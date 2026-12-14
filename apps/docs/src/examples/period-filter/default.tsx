import { useState } from "react"
import { PeriodFilter } from "rgf-ds"

export default function PeriodFilterDemo() {
  const [period, setPeriod] = useState("30d")
  return (
    <div className="rounded-lg ring-1 ring-foreground/10">
      <PeriodFilter value={period} onValueChange={setPeriod} />
    </div>
  )
}
