// Fechas "de calendario" como yyyy-mm-dd en la zona horaria LOCAL del usuario.
//
// No usar `date.toISOString().slice(0, 10)` para esto: toISOString convierte a
// UTC, y en México después de las 6 pm ya devuelve el día siguiente (una
// cotización hecha el 11 por la noche quedaba fechada el 12).

// Date → yyyy-mm-dd (día local).
export function toISODay(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

// Hoy (día local) como yyyy-mm-dd.
export function todayISODay(): string {
  return toISODay(new Date())
}

// Meses abreviados en español, sin punto: "ene", "feb"… "dic".
const shortMonths = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]

export function shortMonthName(date: Date): string {
  return shortMonths[date.getMonth()]
}

// Fecha corta en español: "5 nov 2026". `parts` elige qué mostrar.
export function formatShortDate(date: Date, parts: "day" | "day-month" | "full" = "full"): string {
  const day = String(date.getDate())
  if (parts === "day") return day
  const month = shortMonthName(date)
  return parts === "day-month" ? `${day} ${month}` : `${day} ${month} ${date.getFullYear()}`
}
