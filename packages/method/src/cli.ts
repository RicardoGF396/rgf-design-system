#!/usr/bin/env node
// rgf-method — CLI of the RGF method.
//
//   rgf-method init <module-id> [--name "Display name"] [--dir modules]
//   rgf-method validate [spec files…]      (default: modules/*/module.spec.json)
//   rgf-method schema                      (prints the JSON Schema)
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { parseArgs } from "node:util"

import { moduleSpecJsonSchema } from "./spec.ts"
import { specBaseDir, validateSpec } from "./validate.ts"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const templates = join(root, "templates")

const color = (code: number) => (s: string) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : s)
const red = color(31)
const yellow = color(33)
const green = color(32)
const dim = color(2)

const help = `rgf-method — from problem to requirements, before building with rgf-ds.

Usage
  rgf-method init <module-id> [--name "Display name"] [--dir modules]
      Creates <dir>/<module-id>/ with problem.md, solution.md and module.spec.json.

  rgf-method validate [spec files…]
      Validates module specs. Without files: <dir>/*/module.spec.json.
      Checks screens[].components against the rgf-ds installed in this project.

  rgf-method schema
      Prints the JSON Schema of module.spec.json.

Docs: https://rgf-design-system.vercel.app/method`

const titleCase = (id: string) => id.split("-").map((w) => w[0]!.toUpperCase() + w.slice(1)).join(" ")

function init(id: string | undefined, name: string | undefined, dir: string) {
  if (!id || !/^[a-z][a-z0-9-]*$/.test(id)) {
    console.error(red("Give the module a kebab-case id, e.g. rgf-method init customer-orders"))
    return 1
  }
  const target = resolve(dir, id)
  if (existsSync(target) && readdirSync(target).length > 0) {
    console.error(red(`${relative(process.cwd(), target)} already exists and is not empty.`))
    return 1
  }
  mkdirSync(target, { recursive: true })
  const vars: Record<string, string> = { id, name: name ?? titleCase(id), date: new Date().toISOString().slice(0, 10) }
  for (const file of readdirSync(templates)) {
    const content = readFileSync(join(templates, file), "utf8").replace(/\{\{(\w+)\}\}/g, (m, key: string) => vars[key] ?? m)
    writeFileSync(join(target, file), content)
  }
  const rel = relative(process.cwd(), target)
  console.log(`${green("✓")} Created ${rel}/

  1. ${rel}/problem.md       Understand the problem
  2. ${rel}/solution.md      Choose the solution
  3. ${rel}/module.spec.json Define the requirements

Then run: rgf-method validate ${rel}/module.spec.json`)
  return 0
}

/** rgf-ds exports, from the copy installed in the current project (if any). */
async function loadComponents(): Promise<Set<string> | undefined> {
  try {
    // rgf-ds is ESM-only (no "require" condition), so resolve its package.json
    // and follow the "import" entry by hand.
    const require = createRequire(join(process.cwd(), "package.json"))
    const pkgPath = require.resolve("rgf-ds/package.json")
    const pkg = JSON.parse(readFileSync(pkgPath, "utf8")) as { exports?: { ".": { import?: string } } }
    const entry = join(dirname(pkgPath), pkg.exports?.["."]?.import ?? "dist/index.js")
    const mod: Record<string, unknown> = await import(pathToFileURL(entry).href)
    return new Set(Object.keys(mod))
  } catch {
    return undefined
  }
}

async function validate(files: string[], dir: string) {
  if (files.length === 0) {
    const base = resolve(dir)
    files = existsSync(base)
      ? readdirSync(base)
          .map((d) => join(base, d, "module.spec.json"))
          .filter((f) => existsSync(f))
      : []
    if (files.length === 0) {
      console.error(red(`No specs found in ${dir}/*/module.spec.json. Create one with: rgf-method init <module-id>`))
      return 1
    }
  }

  const components = await loadComponents()
  if (!components) console.log(dim("rgf-ds is not installed here: screens[].components will not be checked.\n"))

  let failed = 0
  for (const file of files) {
    const rel = relative(process.cwd(), resolve(file))
    let json: unknown
    try {
      json = JSON.parse(readFileSync(file, "utf8"))
    } catch (e) {
      console.log(`${red("✗")} ${rel}\n  ${red("error")} ${(e as Error).message}\n`)
      failed++
      continue
    }
    const result = validateSpec(json, { baseDir: specBaseDir(file), components })
    const errors = result.issues.filter((i) => i.level === "error").length
    const warnings = result.issues.length - errors
    const summary = [errors && red(`${errors} error${errors > 1 ? "s" : ""}`), warnings && yellow(`${warnings} warning${warnings > 1 ? "s" : ""}`)]
      .filter(Boolean)
      .join(", ")
    const status = result.spec ? dim(` (${result.spec.status})`) : ""
    console.log(`${result.ok ? green("✓") : red("✗")} ${rel}${status}${summary ? `  ${summary}` : ""}`)
    for (const issue of result.issues) {
      const tag = issue.level === "error" ? red("error  ") : yellow("warning")
      console.log(`  ${tag} ${dim(issue.path)}  ${issue.message}`)
    }
    if (result.issues.length) console.log()
    if (!result.ok) failed++
  }
  return failed ? 1 : 0
}

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      name: { type: "string" },
      dir: { type: "string", default: "modules" },
      help: { type: "boolean", short: "h" },
    },
  })
  const [command, ...rest] = positionals
  if (values.help || !command) {
    console.log(help)
    return 0
  }
  switch (command) {
    case "init":
      return init(rest[0], values.name, values.dir!)
    case "validate":
      return validate(rest, values.dir!)
    case "schema":
      console.log(JSON.stringify(moduleSpecJsonSchema(), null, 2))
      return 0
    default:
      console.error(red(`Unknown command "${command}".\n`))
      console.log(help)
      return 1
  }
}

process.exitCode = await main()
