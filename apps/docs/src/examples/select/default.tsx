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

const statuses = {
  pending: "Awaiting payment",
  paid: "Paid",
  shipped: "Shipped",
  delivered: "Delivered",
}

// SelectItems go inside SelectGroup. Passing `items` lets
// SelectValue show the label instead of the key.
export default function SelectDemo() {
  return (
    <Field className="max-w-xs">
      <FieldLabel>Status</FieldLabel>
      <Select items={statuses} defaultValue="paid">
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {Object.entries(statuses).map(([value, label]) => (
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
