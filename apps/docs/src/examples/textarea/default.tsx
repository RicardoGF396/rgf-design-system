import { Field, FieldDescription, FieldLabel, Textarea } from "rgf-ds"

// Grows with its content up to a maximum, then scrolls.
export default function TextareaDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="notes">Notes</FieldLabel>
      <Textarea id="notes" placeholder="Write something…" />
      <FieldDescription>Visible only to your team.</FieldDescription>
    </Field>
  )
}
