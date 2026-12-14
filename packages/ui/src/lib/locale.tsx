"use client"

// Locale of the built-in text: labels, aria-labels, placeholders, date formats
// and the calendar. English by default; Spanish built in; any other language
// by passing a full `Messages` object.
//
//   <LocaleProvider locale="es">…</LocaleProvider>
//   <LocaleProvider locale="en" messages={{ dataTable: { search: "Find…" } }}>
//
// Components read it with `useLocale()`. Props that set a text explicitly
// (placeholder, title, label…) always win over the locale.
import * as React from "react"
import { enUS, es as dayPickerEs } from "react-day-picker/locale"
import type { Locale as DayPickerLocale } from "react-day-picker"

import { englishDates, spanishDates, type DateFormatters } from "./dates"

export type Messages = DateFormatters & {
  /** BCP 47 tag, used for sorting and Intl formatting ("en-US", "es-MX"). */
  code: string
  /** Locale for react-day-picker (month and weekday names, week start). */
  dayPicker: DayPickerLocale
  common: {
    loading: string
    close: string
    more: string
    morePages: string
    previous: string
    next: string
    previousPage: string
    nextPage: string
    pagination: string
    breadcrumb: string
    toggleSidebar: string
    sidebarTitle: string
    sidebarDescription: string
  }
  toast: { region: string; close: string }
  command: { title: string; description: string; listLabel: string }
  datePicker: { placeholder: string }
  dateRangePicker: { placeholder: string; pickEnd: string }
  dateFilter: {
    filterByDate: string
    active: (label: string) => string
    none: string
    pickRange: string
    clear: string
  }
  /** Labels of the standard period keys (see `periodItems`). */
  period: Record<"hoy" | "7d" | "30d" | "mes", string>
  dataTable: {
    search: string
    filter: string
    columns: string
    configureColumns: string
    noResults: string
    noMatches: (entityPlural: string) => string
    selectAll: string
    selectRow: (id: string) => string
    rowActions: string
    count: (count: number, entityPlural: string) => string
    selected: (selected: number, total: number, entityPlural: string) => string
    rowsPerPage: string
    pageOf: (page: number, total: number) => string
  }
  /** Labels of ACCENTS / NAV_COLORS / FONT_SIZES values, for settings screens. */
  accents: Record<string, string>
  navColors: Record<string, string>
  fontSizes: Record<string, string>
}

export const en: Messages = {
  code: "en-US",
  dayPicker: enUS,
  ...englishDates,
  common: {
    loading: "Loading",
    close: "Close",
    more: "More",
    morePages: "More pages",
    previous: "Previous",
    next: "Next",
    previousPage: "Previous page",
    nextPage: "Next page",
    pagination: "Pagination",
    breadcrumb: "Breadcrumb",
    toggleSidebar: "Toggle sidebar",
    sidebarTitle: "Sidebar",
    sidebarDescription: "Displays the mobile sidebar.",
  },
  toast: { region: "Notifications", close: "Close notification" },
  command: { title: "Command palette", description: "Search for a command to run…", listLabel: "Suggestions" },
  datePicker: { placeholder: "Pick a date" },
  dateRangePicker: { placeholder: "Pick dates", pickEnd: "pick the end" },
  dateFilter: {
    filterByDate: "Filter by date",
    active: (label) => `Date filter: ${label}`,
    none: "No date filter",
    pickRange: "Pick a range",
    clear: "Clear filter",
  },
  period: { hoy: "Today", "7d": "Last 7 days", "30d": "Last 30 days", mes: "This month" },
  dataTable: {
    search: "Search and filter",
    filter: "Filter",
    columns: "Columns",
    configureColumns: "Configure columns",
    noResults: "No results",
    noMatches: (entity) => `No ${entity} match your search.`,
    selectAll: "Select all",
    selectRow: (id) => `Select ${id}`,
    rowActions: "Actions",
    count: (n, entity) => `${n} ${entity}`,
    selected: (n, total, entity) => `${n} of ${total} ${entity} selected`,
    rowsPerPage: "Rows per page",
    pageOf: (page, total) => `Page ${page} of ${total}`,
  },
  accents: {
    neutral: "Neutral",
    azul: "Blue",
    verde: "Green",
    violeta: "Violet",
    rosa: "Pink",
    naranja: "Orange",
    ambar: "Amber",
  },
  navColors: { oscuro: "Dark", pizarra: "Slate", azul: "Blue", verde: "Green", violeta: "Violet", vino: "Wine" },
  fontSizes: { base: "Normal", grande: "Large", xl: "Larger" },
}

export const es: Messages = {
  code: "es-MX",
  dayPicker: dayPickerEs,
  ...spanishDates,
  common: {
    loading: "Cargando",
    close: "Cerrar",
    more: "Más",
    morePages: "Más páginas",
    previous: "Anterior",
    next: "Siguiente",
    previousPage: "Página anterior",
    nextPage: "Página siguiente",
    pagination: "Paginación",
    breadcrumb: "Ruta de navegación",
    toggleSidebar: "Mostrar u ocultar menú",
    sidebarTitle: "Menú",
    sidebarDescription: "Muestra el menú en móvil.",
  },
  toast: { region: "Notificaciones", close: "Cerrar aviso" },
  command: { title: "Paleta de comandos", description: "Busca un comando para ejecutar…", listLabel: "Sugerencias" },
  datePicker: { placeholder: "Selecciona una fecha" },
  dateRangePicker: { placeholder: "Elegir fechas", pickEnd: "elige el final" },
  dateFilter: {
    filterByDate: "Filtrar por fecha",
    active: (label) => `Filtro de fecha: ${label}`,
    none: "Sin filtro de fecha",
    pickRange: "Elige un rango",
    clear: "Quitar filtro",
  },
  period: { hoy: "Hoy", "7d": "Últimos 7 días", "30d": "Últimos 30 días", mes: "Este mes" },
  dataTable: {
    search: "Buscar y filtrar",
    filter: "Filtrar",
    columns: "Columnas",
    configureColumns: "Configurar columnas",
    noResults: "Sin resultados",
    noMatches: (entity) => `No hay ${entity} que coincidan con tu búsqueda.`,
    selectAll: "Seleccionar todos",
    selectRow: (id) => `Seleccionar ${id}`,
    rowActions: "Acciones",
    count: (n, entity) => `${n} ${entity}`,
    selected: (n, total, entity) => `${n} de ${total} ${entity} seleccionados`,
    rowsPerPage: "Filas por página",
    pageOf: (page, total) => `Página ${page} de ${total}`,
  },
  accents: {
    neutral: "Neutral",
    azul: "Azul",
    verde: "Verde",
    violeta: "Violeta",
    rosa: "Rosa",
    naranja: "Naranja",
    ambar: "Ámbar",
  },
  navColors: { oscuro: "Oscuro", pizarra: "Pizarra", azul: "Azul", verde: "Verde", violeta: "Violeta", vino: "Vino" },
  fontSizes: { base: "Normal", grande: "Grande", xl: "Más grande" },
}

export const locales = { en, es } as const
export type LocaleName = keyof typeof locales

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends (...args: never[]) => unknown ? T[K] : T[K] extends object ? DeepPartial<T[K]> : T[K]
}
export type MessageOverrides = DeepPartial<Omit<Messages, "dayPicker">> & { dayPicker?: DayPickerLocale }

function merge(base: Messages, overrides?: MessageOverrides): Messages {
  if (!overrides) return base
  const out: Record<string, unknown> = { ...base }
  for (const [key, value] of Object.entries(overrides)) {
    const current = (base as Record<string, unknown>)[key]
    const isGroup =
      value && typeof value === "object" && current && typeof current === "object" && key !== "dayPicker"
    out[key] = isGroup ? { ...(current as object), ...(value as object) } : value
  }
  return out as Messages
}

const LocaleContext = React.createContext<Messages>(en)

export function LocaleProvider({
  locale = "en",
  messages,
  children,
}: {
  /** Built-in locale name, or a complete `Messages` object for another language. */
  locale?: LocaleName | Messages
  /** Override some texts of the chosen locale. */
  messages?: MessageOverrides
  children: React.ReactNode
}) {
  const value = React.useMemo(
    () => merge(typeof locale === "string" ? locales[locale] : locale, messages),
    [locale, messages]
  )
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

/** The active locale's messages (English outside a LocaleProvider). */
export function useLocale(): Messages {
  return React.useContext(LocaleContext)
}
