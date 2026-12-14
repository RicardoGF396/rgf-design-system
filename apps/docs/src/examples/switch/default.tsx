import { Field, FieldContent, FieldDescription, FieldLabel, Switch } from "rgf-ds"

export default function SwitchDemo() {
  return (
    <Field orientation="horizontal" className="max-w-sm">
      <FieldContent>
        <FieldLabel htmlFor="stock">Avisar stock bajo</FieldLabel>
        <FieldDescription>Cuando un producto baja del mínimo.</FieldDescription>
      </FieldContent>
      <Switch id="stock" defaultChecked />
    </Field>
  )
}
