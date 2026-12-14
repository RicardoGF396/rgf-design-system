import { Field, FieldError, FieldLabel, Input } from "rgf-ds"

export default function InputStates() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <FieldLabel htmlFor="disabled">Disabled</FieldLabel>
        <Input id="disabled" disabled defaultValue="Not editable" />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="tax-id">Tax ID</FieldLabel>
        <Input id="tax-id" aria-invalid defaultValue="ABC12" />
        <FieldError>The tax ID must be 12 or 13 characters.</FieldError>
      </Field>
    </div>
  )
}
