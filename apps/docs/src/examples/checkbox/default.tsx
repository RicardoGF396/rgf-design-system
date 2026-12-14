import { Checkbox, Field, FieldContent, FieldDescription, FieldLabel } from "rgf-ds"

export default function CheckboxDemo() {
  return (
    <div className="grid gap-4">
      <Field orientation="horizontal">
        <Checkbox id="terms" defaultChecked />
        <FieldLabel htmlFor="terms">I accept the terms and conditions</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="news" />
        <FieldContent>
          <FieldLabel htmlFor="news">Receive updates</FieldLabel>
          <FieldDescription>One email a month, no spam.</FieldDescription>
        </FieldContent>
      </Field>
    </div>
  )
}
