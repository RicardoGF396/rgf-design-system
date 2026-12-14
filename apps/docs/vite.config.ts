import { resolve } from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const ui = resolve(import.meta.dirname, "../../packages/ui/src")

// El sitio consume la librería desde su código fuente (sin compilarla) para
// que los cambios se vean al instante; los imports son los mismos que usaría
// una app real: `import { Button } from "rgf-ds"`.
export const uiAliases = [
  { find: /^rgf-ds\/theme\.css$/, replacement: `${ui}/styles/theme.css` },
  { find: /^rgf-ds\/fonts\.css$/, replacement: `${ui}/styles/fonts.css` },
  { find: /^rgf-ds\/chart$/, replacement: `${ui}/chart.ts` },
  { find: /^rgf-ds$/, replacement: `${ui}/index.ts` },
  { find: /^@\//, replacement: `${resolve(import.meta.dirname, "src")}/` },
]

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: uiAliases },
})
