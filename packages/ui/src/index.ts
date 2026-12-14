// RGF DS · punto de entrada público.
// Componentes base (shadcn/ui sobre Base UI)
export * from "./components/alert-dialog"
export * from "./components/alert"
export * from "./components/avatar"
export * from "./components/badge"
export * from "./components/breadcrumb"
export * from "./components/button-group"
export * from "./components/button"
export * from "./components/calendar"
export * from "./components/card"
export * from "./components/checkbox"
export * from "./components/collapsible"
export * from "./components/command"
export * from "./components/date-picker"
export * from "./components/date-range-picker"
export * from "./components/dialog"
export * from "./components/dropdown-menu"
export * from "./components/empty"
export * from "./components/field"
export * from "./components/input-group"
export * from "./components/input-otp"
export * from "./components/input"
export * from "./components/item"
export * from "./components/kbd"
export * from "./components/label"
export * from "./components/pagination"
export * from "./components/popover"
export * from "./components/progress"
export * from "./components/radio-group"
export * from "./components/scroll-area"
export * from "./components/select"
export * from "./components/separator"
export * from "./components/sheet"
export * from "./components/sidebar"
export * from "./components/skeleton"
export * from "./components/slider"
export * from "./components/toast"
export * from "./components/spinner"
export * from "./components/switch"
export * from "./components/table"
export * from "./components/tabs"
export * from "./components/textarea"
export * from "./components/toggle-group"
export * from "./components/toggle"
export * from "./components/tooltip"

// Patrones compuestos
export * from "./patterns/data-table-shell"
export * from "./patterns/date-filter"
export * from "./patterns/page-actions"
export * from "./patterns/period-filter"
export * from "./patterns/sparkline"
export * from "./patterns/status-pill"

// Proveedores de tema y apariencia
export * from "./providers/accent-provider"
export * from "./providers/font-size-provider"
export * from "./providers/nav-color-provider"
export * from "./providers/theme-provider"

// Locale of the built-in text (English by default, Spanish built in)
export {
  LocaleProvider,
  useLocale,
  locales,
  type LocaleName,
  type Messages,
  type MessageOverrides,
} from "./lib/locale"

// Hooks y utilidades
export * from "./hooks/use-mobile"
export * from "./hooks/use-persistent-state"
export { cn, type ClassValue } from "./lib/cn"
export { variants, type VariantProps } from "./lib/variants"
export { toISODay, todayISODay } from "./lib/dates"
