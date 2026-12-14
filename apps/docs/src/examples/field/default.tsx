import {
  Button,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
  Textarea,
} from "rgf-ds"

// Field* da estructura, espaciado y accesibilidad a cualquier formulario.
export default function FieldDemo() {
  return (
    <form className="w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
      <FieldSet>
        <FieldLegend>Datos del cliente</FieldLegend>
        <FieldDescription>Se usan en cotizaciones y facturas.</FieldDescription>
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="nombre">Nombre</FieldLabel>
              <Input id="nombre" placeholder="Ana" />
            </Field>
            <Field>
              <FieldLabel htmlFor="apellido">Apellido</FieldLabel>
              <Input id="apellido" placeholder="Martínez" />
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="direccion">Dirección</FieldLabel>
            <Textarea id="direccion" placeholder="Calle, número, colonia" />
          </Field>
          <FieldSeparator />
          <Field orientation="horizontal">
            <Button type="submit">Guardar</Button>
            <Button type="button" variant="outline">Cancelar</Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  )
}
