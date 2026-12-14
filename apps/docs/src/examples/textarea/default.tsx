import { Field, FieldDescription, FieldLabel, Textarea } from "rgf-ds"

// Crece con el contenido hasta un máximo y luego hace scroll.
export default function TextareaDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="notas">Notas</FieldLabel>
      <Textarea id="notas" placeholder="Escribe algo…" />
      <FieldDescription>Visible solo para tu equipo.</FieldDescription>
    </Field>
  )
}
