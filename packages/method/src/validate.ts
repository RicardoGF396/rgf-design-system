// Validation of a module spec in two passes:
//   1. Shape: the JSON matches the schema (src/spec.ts).
//   2. Consistency: references point to things that exist, every screen is
//      covered by a requirement, the status matches what is filled in…
import { existsSync } from "node:fs"
import { dirname, resolve } from "node:path"

import { ModuleSpec, moduleStatuses } from "./spec.ts"

export type Issue = { level: "error" | "warning"; path: string; message: string }

export type ValidateOptions = {
  /** Folder of the spec file, to check that problem.md and solution.md exist. */
  baseDir?: string
  /** rgf-ds exports. When given, `screens[].components` are checked against it. */
  components?: Set<string>
}

export type ValidationResult = { ok: boolean; spec?: ModuleSpec; issues: Issue[] }

const formatPath = (path: PropertyKey[]) =>
  path.reduce<string>((acc, key) => (typeof key === "number" ? `${acc}[${key}]` : acc ? `${acc}.${String(key)}` : String(key)), "")

function duplicates(values: string[]) {
  const seen = new Set<string>()
  const dups = new Set<string>()
  for (const v of values) (seen.has(v) ? dups : seen).add(v)
  return [...dups]
}

const hasTodo = (value: unknown): boolean =>
  typeof value === "string"
    ? /\bTODO\b/.test(value)
    : Array.isArray(value)
      ? value.some(hasTodo)
      : typeof value === "object" && value !== null
        ? Object.values(value).some(hasTodo)
        : false

export function validateSpec(input: unknown, options: ValidateOptions = {}): ValidationResult {
  const parsed = ModuleSpec.safeParse(input)
  if (!parsed.success) {
    return {
      ok: false,
      issues: parsed.error.issues.map((i) => ({ level: "error", path: formatPath(i.path) || "(root)", message: i.message })),
    }
  }

  const spec = parsed.data
  const issues: Issue[] = []
  const error = (path: string, message: string) => issues.push({ level: "error", path, message })
  const warn = (path: string, message: string) => issues.push({ level: "warning", path, message })

  // Unique ids.
  for (const [list, key] of [
    [spec.entities.map((e) => e.name), "entities"],
    [spec.screens.map((s) => s.id), "screens"],
    [spec.requirements.map((r) => r.id), "requirements"],
    [(spec.permissions ?? []).map((p) => p.id), "permissions"],
  ] as const) {
    for (const dup of duplicates([...list])) error(key, `"${dup}" is defined more than once.`)
  }

  const entities = new Map(spec.entities.map((e) => [e.name, e]))
  const screenIds = new Set(spec.screens.map((s) => s.id))
  const permissionIds = new Set((spec.permissions ?? []).map((p) => p.id))

  // Entities.
  spec.entities.forEach((entity, ei) => {
    for (const dup of duplicates(entity.fields.map((f) => f.name))) error(`entities[${ei}].fields`, `Field "${dup}" is defined more than once.`)
    entity.fields.forEach((field, fi) => {
      const path = `entities[${ei}].fields[${fi}]`
      if (field.type === "enum" && !field.values) error(path, `Field "${field.name}" is an enum: list its "values".`)
      if (field.type !== "enum" && field.values) warn(path, `"values" only applies to enum fields.`)
      if (field.type === "reference" && !field.to) error(path, `Field "${field.name}" is a reference: set "to" to an entity.`)
      if (field.to && !entities.has(field.to)) error(path, `Entity "${field.to}" does not exist.`)
    })
  })

  // Screens.
  spec.screens.forEach((screen, si) => {
    const path = `screens[${si}]`
    const entity = screen.entity ? entities.get(screen.entity) : undefined
    if (screen.entity && !entity) error(`${path}.entity`, `Entity "${screen.entity}" does not exist.`)
    if (entity) {
      const fields = new Set(entity.fields.map((f) => f.name))
      for (const key of ["columns", "filters"] as const) {
        screen[key]?.forEach((name, i) => {
          if (!fields.has(name)) error(`${path}.${key}[${i}]`, `"${name}" is not a field of ${entity.name}.`)
        })
      }
    } else if (screen.columns || screen.filters) {
      error(path, `"columns" and "filters" need an "entity".`)
    }
    if (screen.pattern === "data-table" && !screen.columns?.length) warn(path, `A data-table screen should list its "columns".`)
    for (const dup of duplicates((screen.actions ?? []).map((a) => a.id))) error(`${path}.actions`, `Action "${dup}" is defined more than once.`)
    const primary = (screen.actions ?? []).filter((a) => a.kind === "primary")
    if (primary.length > 1) warn(`${path}.actions`, `${primary.length} primary actions: a screen should have one at most.`)
    screen.actions?.forEach((action, ai) => {
      const ap = `${path}.actions[${ai}]`
      if (action.permission && !permissionIds.has(action.permission)) error(ap, `Permission "${action.permission}" is not in "permissions".`)
      if (action.kind === "destructive" && !action.confirm) error(ap, `Destructive action "${action.id}" must set "confirm": true.`)
    })
    if (options.components) {
      screen.components?.forEach((name, i) => {
        if (!options.components!.has(name)) error(`${path}.components[${i}]`, `"${name}" is not exported by rgf-ds.`)
      })
    }
  })

  // Requirements.
  const covered = new Set<string>()
  spec.requirements.forEach((req, ri) => {
    req.screens?.forEach((id, i) => {
      if (!screenIds.has(id)) error(`requirements[${ri}].screens[${i}]`, `Screen "${id}" does not exist.`)
      covered.add(id)
    })
  })
  for (const screen of spec.screens) {
    if (!covered.has(screen.id)) warn(`screens`, `Screen "${screen.id}" is not covered by any requirement.`)
  }
  if (!spec.requirements.some((r) => r.priority === "must")) warn("requirements", `No "must" requirement: what is the minimum that has to ship?`)

  // Documents.
  if (options.baseDir) {
    for (const key of ["problem", "solution"] as const) {
      const doc = spec[key].doc
      if (!existsSync(resolve(options.baseDir, doc))) error(`${key}.doc`, `File "${doc}" not found next to the spec.`)
    }
  }

  // Status gates: a spec past draft must be complete.
  const approved = moduleStatuses.indexOf(spec.status) >= moduleStatuses.indexOf("approved")
  if (approved) {
    if (spec.openQuestions?.length) error("openQuestions", `Status is "${spec.status}" but there are open questions.`)
    if (hasTodo(spec)) error("(root)", `Status is "${spec.status}" but the spec still has TODOs.`)
  } else if (hasTodo(spec)) {
    warn("(root)", "The spec still has TODOs.")
  }

  return { ok: !issues.some((i) => i.level === "error"), spec, issues }
}

/** Helper for file-based callers: folder that relative `doc` paths resolve against. */
export const specBaseDir = (specPath: string) => dirname(resolve(specPath))
