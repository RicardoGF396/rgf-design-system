// Genera una historia de Storybook por componente a partir de los ejemplos
// del sitio (src/examples) y de sus metadatos (src/lib/docs-data.ts).
// Así el sitio y Storybook nunca se desincronizan.
//   node scripts/generate-stories.ts
import { mkdirSync, rmSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

import { categories, docs, type DocEntry } from "../src/lib/docs-data.ts"
import { playgrounds } from "./playgrounds.ts"

const out = resolve(import.meta.dirname, "../src/stories/components")
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const pascal = (s: string) =>
  s.replace(/(^|[-_ ])(\w)/g, (_, __, c: string) => c.toUpperCase()).replace(/\W/g, "")

const md = (s: string) => s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")

function description(entry: DocEntry) {
  let text = entry.description
  if (entry.guidance?.length) text += "\n\n**Uso**\n\n" + entry.guidance.map((g) => `- ${g}`).join("\n")
  if (entry.fixes?.length) text += "\n\n**Correcciones y mejoras**\n\n" + entry.fixes.map((f) => `- ${f}`).join("\n")
  return text
}

for (const entry of docs) {
  const pg = playgrounds[entry.slug]
  const imports: string[] = []
  const stories: string[] = []

  entry.examples.forEach(([file, title], i) => {
    const id = `Example${i}`
    imports.push(`import ${id} from "../../examples/${entry.slug}/${file}"`)
    imports.push(`import ${id}Source from "../../examples/${entry.slug}/${file}.tsx?raw"`)
    stories.push(`export const ${pascal(file)}: Story = {
  name: ${JSON.stringify(title)},
  render: () => <${id} />,
  parameters: { docs: { source: { code: ${id}Source, language: "tsx" } } },
}`)
  })

  const meta = [
    `  title: ${JSON.stringify(`${entry.category}/${entry.name}`)},`,
    pg ? `  component: ${pg.component},` : "",
    `  tags: ["autodocs"],`,
    `  parameters: {`,
    `    layout: ${JSON.stringify(entry.alignStart ? "padded" : "centered")},`,
    `    docs: { description: { component: \`${md(description(entry))}\` } },`,
    `  },`,
    pg ? pg.meta : "",
  ].filter(Boolean)

  const file = `// ⚠️ Archivo generado por scripts/generate-stories.ts. No lo edites a mano:
// edita el ejemplo en src/examples o los metadatos en src/lib/docs-data.ts.
import type { Meta, StoryObj } from "@storybook/react-vite"
${pg ? pg.imports + "\n" : ""}${imports.join("\n")}

const meta = {
${meta.join("\n")}
} satisfies Meta${pg ? `<typeof ${pg.component}>` : ""}

export default meta
type Story = StoryObj<typeof meta>
${pg ? "\n" + pg.story + "\n" : ""}
${stories.join("\n\n")}
`
    // El prefijo numérico ordena las categorías en el menú de Storybook.
  const order = String(categories.indexOf(entry.category) + 1).padStart(2, "0")
  writeFileSync(resolve(out, `${order}-${entry.slug}.stories.tsx`), file)
}

console.log(`Historias generadas: ${docs.length}`)
