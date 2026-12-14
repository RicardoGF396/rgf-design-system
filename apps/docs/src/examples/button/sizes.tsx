import { ArrowRight, Plus } from "lucide-react"
import { Button } from "rgf-ds"

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">Extra chico</Button>
      <Button size="sm">Chico</Button>
      <Button>Normal</Button>
      <Button size="lg">
        Grande
        <ArrowRight data-icon="inline-end" />
      </Button>
      <Button size="icon" variant="outline" aria-label="Agregar">
        <Plus />
      </Button>
    </div>
  )
}
