import { useState } from "react"
import { CalendarIcon } from "../icons"
import { type DateRange } from "react-day-picker"

import { toISODay } from "../lib/dates"
import { cn } from "../lib/cn"
import { useIsMobile } from "../hooks/use-mobile"
import { Button } from "./button"
import { Calendar } from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { en, useLocale, type Messages } from "../lib/locale"

// Rango de fechas como strings yyyy-mm-dd (encaja con los campos de la base).
export type DateRangeValue = { from: string | null; to: string | null }

// yyyy-mm-dd → Date local (evita el corrimiento por zona horaria).
function toDate(value: string | null): Date | undefined {
  if (!value) return undefined
  const d = new Date(`${value}T00:00:00`)
  return Number.isNaN(d.getTime()) ? undefined : d
}

type DateRangePickerProps = {
  id?: string
  value: DateRangeValue
  onChange: (value: DateRangeValue) => void
  placeholder?: string
  className?: string
  size?: React.ComponentProps<typeof Button>["size"]
}

/** Label of a DateRangeValue: full range, start only, or null when empty.
 *  Pass the active locale (`useLocale()`) to format it; English by default. */
export function dateRangeLabel(value: DateRangeValue, messages: Messages = en): string | null {
  const from = toDate(value.from)
  const to = toDate(value.to)
  if (from && to) return messages.formatRange(from, to)
  if (from) return `${messages.formatDate(from)} – ${messages.dateRangePicker.pickEnd}`
  return null
}

// Calendario de rango en línea (sin botón ni popover), para incrustarlo donde
// haga falta. El rango se arma con DOS clics: el primero fija el inicio y el
// segundo el final (en cualquier orden; el mismo día dos veces = un día).
//
// Se lleva la cuenta aquí en vez de usar el rango que calcula
// react-day-picker, porque desde v9 el primer clic ya devuelve inicio = fin y
// no se puede distinguir "rango completo" de "apenas elegí el inicio". El
// estado vive en el componente: al desmontarse (cerrar el popover) se reinicia.
export function RangeCalendar({
  value,
  onChange,
  onComplete,
  numberOfMonths = 1,
  className,
}: {
  value: DateRangeValue
  onChange: (value: DateRangeValue) => void
  /** Se llama al elegir el segundo extremo (p. ej. para cerrar el popover). */
  onComplete?: () => void
  numberOfMonths?: number
  className?: string
}) {
  // Primer clic pendiente de su pareja. null = el siguiente clic inicia rango.
  const [anchor, setAnchor] = useState<Date | null>(null)

  const range: DateRange | undefined = value.from
    ? { from: toDate(value.from), to: toDate(value.to) }
    : undefined

  const handleDayPick = (day: Date) => {
    if (!anchor) {
      setAnchor(day)
      onChange({ from: toISODay(day), to: null })
      return
    }
    const [from, to] = anchor <= day ? [anchor, day] : [day, anchor]
    onChange({ from: toISODay(from), to: toISODay(to) })
    setAnchor(null)
    onComplete?.()
  }

  return (
    <Calendar
      mode="range"
      selected={range}
      defaultMonth={range?.from}
      numberOfMonths={numberOfMonths}
      className={className}
      onSelect={(_, day) => handleDayPick(day)}
    />
  )
}

// Selector de rango de fechas (shadcn): botón con Popover + RangeCalendar.
// Hermano de DatePicker; se cierra al completar el rango.
export function DateRangePicker({
  id,
  value,
  onChange,
  placeholder,
  className,
  size = "sm",
}: DateRangePickerProps) {
  const msg = useLocale()
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(false)
  const label = dateRangeLabel(value, msg) ?? placeholder ?? msg.dateRangePicker.placeholder

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            variant="outline"
            size={size}
            className={cn(
              "justify-between gap-2 font-normal",
              !value.from && "text-muted-foreground",
              className
            )}
          />
        }
      >
        <CalendarIcon data-icon="inline-start" className="text-muted-foreground" />
        <span className="truncate">{label}</span>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <RangeCalendar
          value={value}
          onChange={onChange}
          onComplete={() => setOpen(false)}
          numberOfMonths={isMobile ? 1 : 2}
        />
      </PopoverContent>
    </Popover>
  )
}
