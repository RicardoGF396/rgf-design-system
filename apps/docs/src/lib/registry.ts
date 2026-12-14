import type { ComponentType } from "react"

// Docs registry: one example = one file in src/examples.
// The same file is rendered live and shown as code.
const modules = import.meta.glob<{ default: ComponentType }>("../examples/*/*.tsx", {
  eager: true,
})
const sources = import.meta.glob<string>("../examples/*/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
})

export type Example = { id: string; title: string; component: ComponentType; code: string }

export { categories, docs } from "./docs-data"
export type { Category, DocEntry } from "./docs-data"
import { docs, type DocEntry } from "./docs-data"

export function getExamples(entry: DocEntry): Example[] {
  return entry.examples.map(([file, title]) => {
    const path = `../examples/${entry.slug}/${file}.tsx`
    const mod = modules[path]
    if (!mod) throw new Error(`Falta el ejemplo ${path}`)
    return { id: file, title, component: mod.default, code: sources[path] }
  })
}

export const docsBySlug = Object.fromEntries(docs.map((d) => [d.slug, d]))

/** Storybook story id (title "Category/Name"). */
export function storyPath(entry: DocEntry) {
  const id = `${entry.category}-${entry.name}`
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  return `?path=/docs/${id}--docs`
}
