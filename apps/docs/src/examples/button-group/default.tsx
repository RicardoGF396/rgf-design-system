import { ChevronDown } from "lucide-react"
import { Button, ButtonGroup } from "rgf-ds"

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="outline">Archivar</Button>
      <Button variant="outline">Reportar</Button>
      <Button variant="outline" size="icon" aria-label="Más opciones">
        <ChevronDown />
      </Button>
    </ButtonGroup>
  )
}
