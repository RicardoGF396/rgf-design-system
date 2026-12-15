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
import { en, useLocale } from "../lib/locale"

// Standard period options, shared by every date filter. Keys are stable
// (hoy / 7d / 30d / mes); labels follow the active locale.
// In DataTableShell they are rendered by DateFilter (calendar icon in the
// table bar); hand-made pages use the PeriodFilter below.

/** Standard periods with English labels. Prefer `usePeriodItems()` to follow the locale. */
export const periodItems: Record<string, string> = { ...en.period }

/** Standard periods (key → label) in the active locale. */
export function usePeriodItems(): Record<string, string> {
  return useLocale().period
}

export function PeriodFilter({
  value,
  onValueChange,
  items,
  className,
}: {
  value: string
  onValueChange: (value: string) => void
  items?: Record<string, string>
  className?: string
}) {
  const localized = usePeriodItems()
  items ??= localized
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
          "flat w-auto gap-1.5 border-0 bg-transparent font-medium text-foreground shadow-none focus-visible:ring-0 dark:bg-transparent",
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
