import { CalendarDaysIcon as CalendarDays } from "../icons"

import { cn } from "../lib/cn"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/select"

// Opciones de periodo estándar, compartidas por todos los filtros por fecha.
// En DataTableShell las pinta DateFilter (ícono en la barra de la tabla); las
// páginas hechas a mano usan el PeriodFilter de abajo (ver docs/PAGES.md).
export const periodItems: Record<string, string> = {
  hoy: "Hoy",
  "7d": "Últimos 7 días",
  "30d": "Últimos 30 días",
  mes: "Este mes",
}

export function PeriodFilter({
  value,
  onValueChange,
  items = periodItems,
  className,
}: {
  value: string
  onValueChange: (value: string) => void
  items?: Record<string, string>
  className?: string
}) {
  const keys = Object.keys(items)
  return (
    <Select
      items={items}
      value={value}
      onValueChange={(v) => onValueChange(v ?? keys[0])}
    >
      <SelectTrigger
        size="sm"
        className={cn(
          "w-auto gap-1.5 border-0 bg-transparent font-medium text-foreground shadow-none focus-visible:ring-0 dark:bg-transparent",
          className
        )}
      >
        <CalendarDays className="size-4 text-muted-foreground" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {Object.entries(items).map(([v, label]) => (
            <SelectItem key={v} value={v}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
