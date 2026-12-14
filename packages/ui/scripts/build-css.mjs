// Copia el tema (para apps con Tailwind v4) y genera styles.css compilado
// (para apps sin Tailwind).
import { execFileSync } from "node:child_process"
import { cpSync, mkdirSync } from "node:fs"
import { resolve } from "node:path"

const root = resolve(import.meta.dirname, "..")
const out = resolve(root, "dist/styles")
mkdirSync(out, { recursive: true })
for (const file of ["theme.css", "animations.css", "shadcn-base.css", "fonts.css"]) {
  cpSync(resolve(root, "src/styles", file), resolve(out, file))
}
execFileSync(
  "npx",
  ["@tailwindcss/cli", "-i", "src/styles/standalone.css", "-o", "dist/styles/styles.css", "--minify"],
  { cwd: root, stdio: "inherit" }
)
console.log("CSS listo en dist/styles")
