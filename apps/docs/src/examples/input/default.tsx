import { Field, FieldDescription, FieldLabel, Input } from "rgf-ds"

export default function InputDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="email">Correo</FieldLabel>
      <Input id="email" type="email" placeholder="tu@empresa.com" />
      <FieldDescription>Te enviaremos la confirmación aquí.</FieldDescription>
    </Field>
  )
}
