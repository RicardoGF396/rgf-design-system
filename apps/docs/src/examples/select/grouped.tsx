import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "rgf-ds"

const items = {
  cdmx: "Ciudad de México (GMT-6)",
  monterrey: "Monterrey (GMT-6)",
  cancun: "Cancún (GMT-5)",
  tijuana: "Tijuana (GMT-8)",
  madrid: "Madrid (GMT+1)",
}

// El menú ya no se corta: toma el ancho de su contenido (mínimo el del
// trigger) en lugar de recortar opciones largas.
export default function SelectGrouped() {
  return (
    <Select items={items} defaultValue="cdmx">
      <SelectTrigger className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>México</SelectLabel>
          <SelectItem value="cdmx">{items.cdmx}</SelectItem>
          <SelectItem value="monterrey">{items.monterrey}</SelectItem>
          <SelectItem value="cancun">{items.cancun}</SelectItem>
          <SelectItem value="tijuana">{items.tijuana}</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europa</SelectLabel>
          <SelectItem value="madrid">{items.madrid}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
