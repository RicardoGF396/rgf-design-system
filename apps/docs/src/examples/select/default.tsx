import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "rgf-ds"

const estados = {
  pendiente: "Pendiente de pago",
  pagado: "Pagado",
  enviado: "Enviado",
  entregado: "Entregado",
}

// Los SelectItem van dentro de SelectGroup. Pasar `items` permite que
// SelectValue muestre la etiqueta en vez de la clave.
export default function SelectDemo() {
  return (
    <Field className="max-w-xs">
      <FieldLabel>Estatus</FieldLabel>
      <Select items={estados} defaultValue="pagado">
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {Object.entries(estados).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  )
}
