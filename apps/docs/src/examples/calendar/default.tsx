import { useState } from "react"
import { enUS } from "date-fns/locale"
import { Calendar } from "rgf-ds"

export default function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      locale={enUS}
      className="rounded-lg ring-1 ring-foreground/10"
    />
  )
}
