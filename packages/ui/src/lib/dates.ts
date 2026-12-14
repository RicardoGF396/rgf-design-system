// Calendar dates as yyyy-mm-dd in the user's LOCAL time zone.
//
// Do not use `date.toISOString().slice(0, 10)` for this: toISOString converts
// to UTC, so in Mexico after 6 pm it already returns the next day (a quote made
// on the 11th at night ended up dated the 12th).

/** Date → yyyy-mm-dd (local day). */
export function toISODay(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

/** Today (local day) as yyyy-mm-dd. */
export function todayISODay(): string {
  return toISODay(new Date())
}

/** Short month name for a BCP 47 locale, without a trailing dot: "Nov", "nov". */
export function shortMonthName(date: Date, code = "en-US"): string {
  return date.toLocaleString(code, { month: "short" }).replace(/\.$/, "")
}

// ── Formats used by the built-in locales ────────────────────────────────────
//
// English: "Nov 5, 2026" · range "Nov 3 – 11, 2026" / "Nov 28 – Dec 5, 2026"
// Spanish: "5 nov 2026"  · range "3 – 11 nov 2026"  / "28 nov – 5 dic 2026"
// Ranges never repeat what both ends share.

export type DateFormatters = {
  /** A single date, short: "Nov 5, 2026". */
  formatDate: (date: Date) => string
  /** A full range, without repeating shared parts. */
  formatRange: (from: Date, to: Date) => string
}

const sameDay = (a: Date, b: Date) => a.getTime() === b.getTime()

export const englishDates: DateFormatters = {
  formatDate: (d) => `${shortMonthName(d, "en-US")} ${d.getDate()}, ${d.getFullYear()}`,
  formatRange(from, to) {
    const f = englishDates.formatDate
    if (sameDay(from, to)) return f(from)
    if (from.getFullYear() !== to.getFullYear()) return `${f(from)} – ${f(to)}`
    const start = `${shortMonthName(from, "en-US")} ${from.getDate()}`
    const end =
      from.getMonth() === to.getMonth() ? `${to.getDate()}, ${to.getFullYear()}` : f(to)
    return `${start} – ${end}`
  },
}

export const spanishDates: DateFormatters = {
  formatDate: (d) => `${d.getDate()} ${shortMonthName(d, "es-MX")} ${d.getFullYear()}`,
  formatRange(from, to) {
    const f = spanishDates.formatDate
    if (sameDay(from, to)) return f(from)
    if (from.getFullYear() !== to.getFullYear()) return `${f(from)} – ${f(to)}`
    const start =
      from.getMonth() === to.getMonth()
        ? String(from.getDate())
        : `${from.getDate()} ${shortMonthName(from, "es-MX")}`
    return `${start} – ${f(to)}`
  },
}
