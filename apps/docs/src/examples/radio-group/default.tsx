import { Field, FieldLabel, RadioGroup, RadioGroupItem } from "rgf-ds"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="standard" className="w-fit">
      {[
        { value: "standard", label: "Standard shipping (3–5 days)" },
        { value: "express", label: "Express shipping (24 h)" },
        { value: "pickup", label: "In-store pickup" },
      ].map((option) => (
        <Field key={option.value} orientation="horizontal">
          <RadioGroupItem value={option.value} id={option.value} />
          <FieldLabel htmlFor={option.value}>{option.label}</FieldLabel>
        </Field>
      ))}
    </RadioGroup>
  )
}
