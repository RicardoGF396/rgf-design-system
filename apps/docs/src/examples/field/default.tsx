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

// Field* gives structure, spacing and accessibility to any form.
export default function FieldDemo() {
  return (
    <form className="w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
      <FieldSet>
        <FieldLegend>Customer details</FieldLegend>
        <FieldDescription>Used on quotes and invoices.</FieldDescription>
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="first-name">First name</FieldLabel>
              <Input id="first-name" placeholder="Ana" />
            </Field>
            <Field>
              <FieldLabel htmlFor="last-name">Last name</FieldLabel>
              <Input id="last-name" placeholder="Martínez" />
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="address">Address</FieldLabel>
            <Textarea id="address" placeholder="Street, number, neighborhood" />
          </Field>
          <FieldSeparator />
          <Field orientation="horizontal">
            <Button type="submit">Save</Button>
            <Button type="button" variant="outline">Cancel</Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  )
}
