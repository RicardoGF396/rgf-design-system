import { Field, FieldContent, FieldDescription, FieldLabel, Switch } from "rgf-ds"

export default function SwitchDemo() {
  return (
    <Field orientation="horizontal" className="max-w-sm">
      <FieldContent>
        <FieldLabel htmlFor="stock">Low stock alert</FieldLabel>
        <FieldDescription>When a product drops below the minimum.</FieldDescription>
      </FieldContent>
      <Switch id="stock" defaultChecked />
    </Field>
  )
}
