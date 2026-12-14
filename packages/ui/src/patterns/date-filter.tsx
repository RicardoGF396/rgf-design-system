import { useState } from "react"
import { CalendarDaysIcon as CalendarDays, CheckIcon as Check } from "../icons"

import { cn } from "../lib/cn"
import { useIsMobile } from "../hooks/use-mobile"
import { Button } from "../components/button"
import {
  RangeCalendar,
  dateRangeLabel,
  type DateRangeValue,
} from "../components/date-range-picker"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../components/popover"
import { useLocale } from "../lib/locale"

// Valor de `period` cuando el filtro es un rango elegido en el calendario.
export const CUSTOM_PERIOD = "personalizado"

const EMPTY_RANGE: DateRangeValue = { from: null, to: null }

type DateFilterProps = {
  /** Preset periods (key → label). Defaults to the standard periods in the active locale. */
  items?: Record<string, string>
  /** Clave del periodo activo, CUSTOM_PERIOD, o null = sin filtro de fecha. */
  period: string | null
  onPeriodChange: (period: string | null) => void
  /** Rango personalizado. Si no se pasa `onRangeChange`, no hay calendario. */
  range?: DateRangeValue
  onRangeChange?: (range: DateRangeValue) => void
  className?: string
}

// Filtro por fecha de la barra de la tabla: solo el ícono del calendario, con
// un punto cuando hay un filtro activo (mismo lenguaje que el filtro de
// estado). Al abrirlo: periodos predefinidos, calendario para un rango propio
// y "Quitar filtro". Presentacional: el estado lo maneja quien lo usa.
export function DateFilter({
  items: itemsProp,
  period,
  onPeriodChange,
  range = EMPTY_RANGE,
  onRangeChange,
  className,
}: DateFilterProps) {
  const isMobile = useIsMobile()
  const msg = useLocale()
  const items: Record<string, string> = itemsProp ?? msg.period
  const [open, setOpen] = useState(false)

  const active = period != null
  const label =
    period == null
      ? msg.dateFilter.none
      : period === CUSTOM_PERIOD
        ? (dateRangeLabel(range, msg) ?? msg.dateFilter.pickRange)
        : (items[period] ?? period)

  const pickPreset = (key: string) => {
    onPeriodChange(key)
    onRangeChange?.(EMPTY_RANGE)
    setOpen(false)
  }

  const pickRange = (next: DateRangeValue) => {
    onRangeChange?.(next)
    if (period !== CUSTOM_PERIOD) onPeriodChange(CUSTOM_PERIOD)
  }

  const clear = () => {
    onPeriodChange(null)
    onRangeChange?.(EMPTY_RANGE)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={
              active ? msg.dateFilter.active(label) : msg.dateFilter.filterByDate
            }
            title={active ? label : msg.dateFilter.filterByDate}
            className={cn("relative", className)}
          />
        }
      >
        <CalendarDays
          className={active ? "text-primary" : "text-muted-foreground"}
        />
        {active && (
          <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-primary ring-2 ring-card" />
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto gap-0 p-0">
        <div className="flex flex-col md:flex-row">
          {/* Periodos predefinidos: columna en escritorio, chips en móvil. */}
          <div className="flex flex-row flex-wrap gap-1 p-2 md:w-44 md:flex-col md:flex-nowrap">
            {Object.entries(items).map(([key, text]) => (
              <Button
                key={key}
                variant={
                  isMobile
                    ? period === key
                      ? "default"
                      : "outline"
                    : period === key
                      ? "secondary"
                      : "ghost"
                }
                size="sm"
                aria-pressed={period === key}
                className="justify-between font-normal"
                onClick={() => pickPreset(key)}
              >
                {text}
                {period === key && <Check className="hidden md:block" />}
              </Button>
            ))}
          </div>
          {onRangeChange && (
            <div className="flex justify-center border-t md:border-t-0 md:border-l">
              <RangeCalendar
                value={range}
                onChange={pickRange}
                onComplete={() => setOpen(false)}
              />
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 border-t py-1.5 pr-1.5 pl-3">
          <span className="truncate text-sm text-muted-foreground">
            {label}
          </span>
          <Button variant="ghost" size="sm" disabled={!active} onClick={clear}>
            {msg.dateFilter.clear}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
