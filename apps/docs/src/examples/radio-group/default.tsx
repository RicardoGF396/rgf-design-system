import { Field, FieldLabel, RadioGroup, RadioGroupItem } from "rgf-ds"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="estandar" className="w-fit">
      {[
        { value: "estandar", label: "Envío estándar (3–5 días)" },
        { value: "express", label: "Envío express (24 h)" },
        { value: "recoger", label: "Recoger en tienda" },
      ].map((option) => (
        <Field key={option.value} orientation="horizontal">
          <RadioGroupItem value={option.value} id={option.value} />
          <FieldLabel htmlFor={option.value}>{option.label}</FieldLabel>
        </Field>
      ))}
    </RadioGroup>
  )
}
