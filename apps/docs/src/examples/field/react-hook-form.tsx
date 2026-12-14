import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { Button, Field, FieldError, FieldGroup, FieldLabel, Input, toast } from "rgf-ds"

const schema = z.object({
  name: z.string().min(2, "Enter at least 2 characters"),
  email: z.email("Invalid email"),
})

// Forms: react-hook-form + zod + Field*.
export default function FieldWithReactHookForm() {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "" },
  })

  return (
    <form
      className="w-full max-w-sm"
      onSubmit={form.handleSubmit((data) => toast.success(`Saved: ${data.name}`))}
    >
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-name">Name</FieldLabel>
              <Input id="rhf-name" aria-invalid={fieldState.invalid} {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-email">Email</FieldLabel>
              <Input id="rhf-email" type="email" aria-invalid={fieldState.invalid} {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Button type="submit">Submit</Button>
      </FieldGroup>
    </form>
  )
}
