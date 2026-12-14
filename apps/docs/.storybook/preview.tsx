import { useEffect } from "react"
import type { Preview } from "@storybook/react-vite"
import { Toaster, TooltipProvider } from "rgf-ds"

import "../src/index.css"

const accents = ["neutral", "azul", "verde", "violeta", "rosa", "naranja", "ambar"]
const navColors = ["oscuro", "pizarra", "azul", "verde", "violeta", "vino"]

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Tema",
      toolbar: {
        title: "Tema",
        icon: "mirror",
        items: [
          { value: "light", title: "Claro", icon: "sun" },
          { value: "dark", title: "Oscuro", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
    accent: {
      description: "Color de acento",
      toolbar: { title: "Acento", icon: "paintbrush", items: accents, dynamicTitle: true },
    },
    nav: {
      description: "Color de navegación",
      toolbar: { title: "Navegación", icon: "sidebar", items: navColors, dynamicTitle: true },
    },
  },
  initialGlobals: { theme: "light", accent: "neutral", nav: "oscuro" },
  decorators: [
    (Story, context) => {
      const { theme, accent, nav } = context.globals as Record<string, string>
      useEffect(() => {
        const root = document.documentElement
        root.classList.remove("light", "dark")
        root.classList.add(theme)
        if (accent === "neutral") root.removeAttribute("data-accent")
        else root.setAttribute("data-accent", accent)
        if (nav === "oscuro") root.removeAttribute("data-nav")
        else root.setAttribute("data-nav", nav)
      }, [theme, accent, nav])
      return (
        <TooltipProvider>
          <Story />
          <Toaster theme={theme as "light" | "dark"} />
        </TooltipProvider>
      )
    },
  ],
  parameters: {
    layout: "centered",
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    backgrounds: { disable: true },
    a11y: { test: "todo" },
    options: {
      storySort: {
        order: ["Introducción", "Acciones", "Formularios", "Fechas", "Datos", "Overlays", "Navegación", "Patrones"],
      },
    },
  },
}

export default preview
