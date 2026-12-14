// Writes the JSON Schema of module.spec.json (generated from src/spec.ts).
//   node scripts/build-schema.ts [--out path]   (default: schema/module-spec.schema.json)
import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { parseArgs } from "node:util"

import { moduleSpecJsonSchema } from "../src/spec.ts"

const { values } = parseArgs({ options: { out: { type: "string" } } })
const out = resolve(values.out ?? resolve(import.meta.dirname, "../schema/module-spec.schema.json"))
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, JSON.stringify(moduleSpecJsonSchema(), null, 2) + "\n")
console.log(`Schema written to ${out}`)
