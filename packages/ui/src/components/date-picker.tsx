import { useState } from "react"
import { es } from "react-day-picker/locale"
import { CalendarIcon } from "../icons"

import { cn } from "../lib/cn"
import { shortMonthName } from "../lib/dates"
import { Button } from "./button"
import { Calendar } from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

// Convierte un valor yyyy-mm-dd a Date local (evita el corrimiento por zona
// horaria que provoca `new Date("yyyy-mm-dd")`).
function toDate(value: string | null): Date | undefined {
  if (!value) return undefined
  const d = new Date(`${value}T00:00:00`)
  return Number.isNaN(d.getTime()) ? undefined : d
}

// Date local → yyyy-mm-dd (sin tocar la zona horaria).
function toISO(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

type DatePickerProps = {
  id?: string
  value: string | null
  onChange: (value: string | null) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

// Selector de fecha (shadcn): botón con Popover + Calendar. Trabaja con
// strings yyyy-mm-dd para encajar con los campos de la base.
export function DatePicker({
  id,
  value,
  onChange,
  placeholder = "Selecciona una fecha",
  disabled,
  className,
}: DatePickerProps) {
  const [open, setOpen] = useState(false)
  const date = toDate(value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-between font-normal",
              !date && "text-muted-foreground",
              className
            )}
          />
        }
      >
        <span className="truncate">
          {date ? `${date.getDate()} de ${shortMonthName(date)}, ${date.getFullYear()}` : placeholder}
        </span>
        <CalendarIcon data-icon="inline-end" className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          defaultMonth={date}
          locale={es}
          autoFocus
          onSelect={(d) => {
            onChange(d ? toISO(d) : null)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
