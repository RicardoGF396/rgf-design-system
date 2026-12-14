import type { ReactNode, SVGProps } from "react"

// Íconos propios de RGF DS: rejilla de 24 px, trazo de 2 px y puntas redondas,
// pintados con `currentColor`. El tamaño lo decide el CSS del componente
// (`size-4`, `[&_svg]:size-3.5`…); width/height son solo el valor por defecto.

export type IconProps = SVGProps<SVGSVGElement>

function createIcon(name: string, children: ReactNode) {
  function Icon({ className, ...props }: IconProps) {
    // Decorativo salvo que se le dé nombre accesible (p. ej. el Spinner).
    const labelled = props["aria-label"] || props["aria-labelledby"] || props.role
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={labelled ? undefined : true}
        data-icon-name={name}
        className={className}
        {...props}
      >
        {children}
      </svg>
    )
  }
  Icon.displayName = `${name}Icon`
  return Icon
}

const frame = <rect x="3" y="3" width="18" height="18" rx="2" />
const calendar = (
  <>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M8 2v4M16 2v4M3 10h18" />
  </>
)

export const ChevronDownIcon = createIcon("ChevronDown", <path d="m6 9 6 6 6-6" />)
export const ChevronUpIcon = createIcon("ChevronUp", <path d="m6 15 6-6 6 6" />)
export const ChevronLeftIcon = createIcon("ChevronLeft", <path d="m15 6-6 6 6 6" />)
export const ChevronRightIcon = createIcon("ChevronRight", <path d="m9 6 6 6-6 6" />)
export const ChevronsUpDownIcon = createIcon("ChevronsUpDown", <path d="m7 9 5-5 5 5M7 15l5 5 5-5" />)
export const CheckIcon = createIcon("Check", <path d="M20 6 9 17l-5-5" />)
export const XIcon = createIcon("X", <path d="M18 6 6 18M6 6l12 12" />)
export const MinusIcon = createIcon("Minus", <path d="M5 12h14" />)
export const SearchIcon = createIcon(
  "Search",
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </>
)
export const MoreHorizontalIcon = createIcon(
  "MoreHorizontal",
  <>
    <circle cx="5" cy="12" r="1" />
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
  </>
)
export const CalendarIcon = createIcon("Calendar", calendar)
export const CalendarDaysIcon = createIcon(
  "CalendarDays",
  <>
    {calendar}
    <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
  </>
)
export const CircleCheckIcon = createIcon(
  "CircleCheck",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </>
)
export const InfoIcon = createIcon(
  "Info",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4.5M12 8h.01" />
  </>
)
export const TriangleAlertIcon = createIcon(
  "TriangleAlert",
  <path d="M10.27 3.98 2.32 17.5A2 2 0 0 0 4.05 20.5h15.9a2 2 0 0 0 1.73-3L13.73 3.98a2 2 0 0 0-3.46 0ZM12 9v4M12 17h.01" />
)
export const OctagonXIcon = createIcon(
  "OctagonX",
  <path d="M8 2h8l6 6v8l-6 6H8l-6-6V8l6-6ZM15 9l-6 6M9 9l6 6" />
)
export const LoaderIcon = createIcon("Loader", <path d="M21 12a9 9 0 1 1-6.2-8.56" />)
export const PanelLeftIcon = createIcon(
  "PanelLeft",
  <>
    {frame}
    <path d="M9 3v18" />
  </>
)
export const Columns3Icon = createIcon(
  "Columns3",
  <>
    {frame}
    <path d="M9 3v18M15 3v18" />
  </>
)
export const FilterIcon = createIcon("Filter", <path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4Z" />)
