import { useState } from "react"
import { DateRangePicker, type DateRangeValue } from "rgf-ds"

// Two-click range: the first click sets the start, the second the end.
export default function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRangeValue>({ from: null, to: null })
  return <DateRangePicker value={range} onChange={setRange} size="default" />
}
