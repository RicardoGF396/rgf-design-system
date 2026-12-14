import { useState } from "react"
import { DatePicker, Field, FieldLabel } from "rgf-ds"

// Trabaja con strings yyyy-mm-dd (sin corrimientos por zona horaria).
export default function DatePickerDemo() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="entrega">Fecha de entrega</FieldLabel>
      <DatePicker id="entrega" value={value} onChange={setValue} />
    </Field>
  )
}
