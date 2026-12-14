import { Field, FieldDescription, FieldLabel, Input } from "rgf-ds"

export default function InputDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <Input id="email" type="email" placeholder="you@company.com" />
      <FieldDescription>We will send the confirmation here.</FieldDescription>
    </Field>
  )
}
