import { useState } from "react"
import { DateFilter, periodItems, type DateRangeValue } from "rgf-ds"

// Compact date filter (icon shows a dot when a filter is active).
export default function DateFilterDemo() {
  const [period, setPeriod] = useState<string | null>(null)
  const [range, setRange] = useState<DateRangeValue>({ from: null, to: null })
  return (
    <div className="flex items-center gap-3 rounded-lg px-2 py-1 ring-1 ring-foreground/10">
      <span className="text-sm text-muted-foreground">Period: {period ?? "all"}</span>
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
