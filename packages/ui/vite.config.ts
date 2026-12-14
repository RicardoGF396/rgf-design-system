import { resolve } from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

import pkg from "./package.json" with { type: "json" }

// Todo lo que sea dependencia o peer se queda fuera del bundle: lo instala
// la app que consume la librería.
const external = [
  ...Object.keys(pkg.dependencies),
  ...Object.keys(pkg.peerDependencies),
  "react/jsx-runtime",
]
const isExternal = (id: string) =>
  external.some((dep) => id === dep || id.startsWith(`${dep}/`))

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: false,
    sourcemap: true,
    minify: false,
    lib: {
      entry: {
        index: resolve(import.meta.dirname, "src/index.ts"),
        // Subruta opcional: rgf-ds/chart (requiere recharts).
        chart: resolve(import.meta.dirname, "src/chart.ts"),
      },
      formats: ["es"],
    },
    rolldownOptions: {
      external: isExternal,
      output: {
        // Un archivo por módulo: mejor tree-shaking en la app consumidora.
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
        // Compatibilidad con React Server Components (Next.js App Router).
        banner: '"use client";',
      },
    },
  },
})
