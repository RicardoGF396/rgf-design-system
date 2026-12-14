import { BookOpen, Languages, Palette, Rocket, SwatchBook, Wrench, type LucideIcon } from "lucide-react"

// Site guides (sidebar, search and footer).
export const guides: { to: string; label: string; description: string; icon: LucideIcon }[] = [
  { to: "/docs/installation", label: "Installation", description: "Install the package and set up the styles.", icon: Rocket },
  { to: "/docs/theming", label: "Theming and providers", description: "Dark mode, accents and your own brand.", icon: Palette },
  { to: "/docs/localization", label: "Localization", description: "English, Spanish or your own language.", icon: Languages },
  { to: "/docs/tokens", label: "Design tokens", description: "The system's colors, typography and radii.", icon: SwatchBook },
  { to: "/docs/changelog", label: "Changelog", description: "What changed in each version.", icon: Wrench },
]

export const storybookIcon = BookOpen
