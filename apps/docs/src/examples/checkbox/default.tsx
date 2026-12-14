import { Checkbox, Field, FieldContent, FieldDescription, FieldLabel } from "rgf-ds"

export default function CheckboxDemo() {
  return (
    <div className="grid gap-4">
      <Field orientation="horizontal">
        <Checkbox id="terms" defaultChecked />
        <FieldLabel htmlFor="terms">Acepto los términos y condiciones</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="news" />
        <FieldContent>
          <FieldLabel htmlFor="news">Recibir novedades</FieldLabel>
          <FieldDescription>Un correo al mes, sin spam.</FieldDescription>
        </FieldContent>
      </Field>
    </div>
  )
}
