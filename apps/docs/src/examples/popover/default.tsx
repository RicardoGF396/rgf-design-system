import {
  Button,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "rgf-ds"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Dimensiones</PopoverTrigger>
      <PopoverContent className="w-72">
        <PopoverHeader>
          <PopoverTitle>Dimensiones</PopoverTitle>
          <PopoverDescription>Medidas del paquete en cm.</PopoverDescription>
        </PopoverHeader>
        <div className="grid grid-cols-3 gap-2">
          {["Largo", "Ancho", "Alto"].map((label) => (
            <Field key={label}>
              <FieldLabel htmlFor={label}>{label}</FieldLabel>
              <Input id={label} type="number" defaultValue={20} />
            </Field>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
