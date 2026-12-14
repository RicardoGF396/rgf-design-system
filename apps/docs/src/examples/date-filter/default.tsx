import { useState } from "react"
import { DateFilter, periodItems, type DateRangeValue } from "rgf-ds"

// Filtro de fecha compacto (ícono con punto cuando hay filtro activo).
export default function DateFilterDemo() {
  const [period, setPeriod] = useState<string | null>(null)
  const [range, setRange] = useState<DateRangeValue>({ from: null, to: null })
  return (
    <div className="flex items-center gap-3 rounded-lg px-2 py-1 ring-1 ring-foreground/10">
      <span className="text-sm text-muted-foreground">Periodo: {period ?? "todos"}</span>
      <DateFilter
        items={periodItems}
        period={period}
        onPeriodChange={setPeriod}
        range={range}
        onRangeChange={setRange}
      />
    </div>
  )
}
