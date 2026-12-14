import { useState } from "react"
import { DatePicker, Field, FieldLabel } from "rgf-ds"

// Works with yyyy-mm-dd strings (no time zone shifts).
export default function DatePickerDemo() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="delivery">Delivery date</FieldLabel>
      <DatePicker id="delivery" value={value} onChange={setValue} />
    </Field>
  )
}
