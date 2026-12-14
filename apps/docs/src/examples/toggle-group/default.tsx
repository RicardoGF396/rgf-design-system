import { AlignCenter, AlignLeft, AlignRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "rgf-ds"

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup variant="outline" defaultValue={["izquierda"]}>
      <ToggleGroupItem value="izquierda" aria-label="Alinear a la izquierda">
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="centro" aria-label="Centrar">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="derecha" aria-label="Alinear a la derecha">
        <AlignRight />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
