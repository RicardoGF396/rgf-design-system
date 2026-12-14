import { Field, FieldError, FieldLabel, Input } from "rgf-ds"

export default function InputStates() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <FieldLabel htmlFor="disabled">Deshabilitado</FieldLabel>
        <Input id="disabled" disabled defaultValue="No editable" />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="rfc">RFC</FieldLabel>
        <Input id="rfc" aria-invalid defaultValue="ABC12" />
        <FieldError>El RFC debe tener 12 o 13 caracteres.</FieldError>
      </Field>
    </div>
  )
}
