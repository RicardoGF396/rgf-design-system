import * as React from "react"

import { safeGet, safeSet } from "../lib/storage"
import { en } from "../lib/locale"

// Tamaños de texto disponibles. "base" es el por defecto (100%); los otros dos
// agrandan toda la interfaz para quienes necesitan verla más grande.
// El escalado se aplica sobre el tamaño de fuente de la raíz: como todo el
// panel usa unidades rem, texto, espaciados y controles crecen en proporción.
export const FONT_SIZES = [
  { value: "base", label: en.fontSizes["base"], scale: 1 },
  { value: "grande", label: en.fontSizes["grande"], scale: 1.15 },
  { value: "xl", label: en.fontSizes["xl"], scale: 1.3 },
] as const

export type FontSize = (typeof FONT_SIZES)[number]["value"]

type FontSizeState = { fontSize: FontSize; setFontSize: (size: FontSize) => void }

const FontSizeContext = React.createContext<FontSizeState | undefined>(undefined)

const STORAGE_KEY = "font-size"

function isFontSize(value: string | null): value is FontSize {
  return !!value && FONT_SIZES.some((s) => s.value === value)
}

function apply(size: FontSize) {
  const root = document.documentElement
  const scale = FONT_SIZES.find((s) => s.value === size)?.scale ?? 1
  if (scale === 1) {
    root.style.removeProperty("font-size")
    root.removeAttribute("data-font-size")
  } else {
    // Porcentaje relativo al tamaño base del navegador (respeta su zoom).
    root.style.fontSize = `${scale * 100}%`
    root.setAttribute("data-font-size", size)
  }
}

export function FontSizeProvider({
  children,
  defaultFontSize = "base",
}: {
  children: React.ReactNode
  defaultFontSize?: FontSize
}) {
  const [fontSize, setFontSizeState] = React.useState<FontSize>(() => {
    if (typeof window === "undefined") return defaultFontSize
    const stored = safeGet(STORAGE_KEY)
    return isFontSize(stored) ? stored : defaultFontSize
  })

  React.useEffect(() => {
    apply(fontSize)
  }, [fontSize])

  const setFontSize = React.useCallback((next: FontSize) => {
    safeSet(STORAGE_KEY, next)
    setFontSizeState(next)
  }, [])

  const value = React.useMemo(
    () => ({ fontSize, setFontSize }),
    [fontSize, setFontSize]
  )

  return (
    <FontSizeContext.Provider value={value}>
      {children}
    </FontSizeContext.Provider>
  )
}

export function useFontSize() {
  const context = React.useContext(FontSizeContext)
  if (!context) {
    throw new Error("useFontSize must be used within a FontSizeProvider")
  }
  return context
}
