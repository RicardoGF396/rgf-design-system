import { Checkbox, Label } from "rgf-ds"

export default function LabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="recordar" />
      <Label htmlFor="recordar">Recordarme</Label>
    </div>
  )
}
