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
  cdmx: "Mexico City (GMT-6)",
  monterrey: "Monterrey (GMT-6)",
  cancun: "Cancun (GMT-5)",
  tijuana: "Tijuana (GMT-8)",
  madrid: "Madrid (GMT+1)",
}

// The menu no longer gets cut off: it takes the width of its content (at least
// the trigger width) instead of clipping long options.
export default function SelectGrouped() {
  return (
    <Select items={items} defaultValue="cdmx">
      <SelectTrigger className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Mexico</SelectLabel>
          <SelectItem value="cdmx">{items.cdmx}</SelectItem>
          <SelectItem value="monterrey">{items.monterrey}</SelectItem>
          <SelectItem value="cancun">{items.cancun}</SelectItem>
          <SelectItem value="tijuana">{items.tijuana}</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="madrid">{items.madrid}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
