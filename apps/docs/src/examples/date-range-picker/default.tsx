import { useState } from "react"
import { DateRangePicker, type DateRangeValue } from "rgf-ds"

// Rango con dos clics: el primero fija el inicio y el segundo el final.
export default function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRangeValue>({ from: null, to: null })
  return <DateRangePicker value={range} onChange={setRange} size="default" />
}
