import { BookOpen, Palette, Rocket, SwatchBook, Wrench, type LucideIcon } from "lucide-react"

// Guías del sitio (sidebar, buscador y pie de página).
export const guides: { to: string; label: string; description: string; icon: LucideIcon }[] = [
  { to: "/docs/instalacion", label: "Instalación", description: "Instala el paquete y configura los estilos.", icon: Rocket },
  { to: "/docs/temas", label: "Temas y providers", description: "Modo oscuro, acentos y tu propia marca.", icon: Palette },
  { to: "/docs/tokens", label: "Tokens de diseño", description: "Colores, tipografía y radios del sistema.", icon: SwatchBook },
  { to: "/docs/novedades", label: "Novedades", description: "Qué cambió en cada versión.", icon: Wrench },
]

export const storybookIcon = BookOpen
