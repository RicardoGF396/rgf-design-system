import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { Button, Field, FieldError, FieldGroup, FieldLabel, Input, toast } from "rgf-ds"

const schema = z.object({
  nombre: z.string().min(2, "Escribe al menos 2 caracteres"),
  correo: z.email("Correo no válido"),
})

// Formularios: react-hook-form + zod + Field*.
export default function FieldWithReactHookForm() {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { nombre: "", correo: "" },
  })

  return (
    <form
      className="w-full max-w-sm"
      onSubmit={form.handleSubmit((data) => toast.success(`Guardado: ${data.nombre}`))}
    >
      <FieldGroup>
        <Controller
          name="nombre"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-nombre">Nombre</FieldLabel>
              <Input id="rhf-nombre" aria-invalid={fieldState.invalid} {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="correo"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-correo">Correo</FieldLabel>
              <Input id="rhf-correo" type="email" aria-invalid={fieldState.invalid} {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Button type="submit">Enviar</Button>
      </FieldGroup>
    </form>
  )
}
