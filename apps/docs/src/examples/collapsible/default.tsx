import { ChevronRight } from "lucide-react"
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "rgf-ds"

export default function CollapsibleDemo() {
  return (
    <Collapsible className="w-full max-w-sm rounded-lg ring-1 ring-foreground/10">
      <CollapsibleTrigger
        render={<Button variant="ghost" className="w-full justify-between" />}
      >
        Detalles del envío
        <ChevronRight className="transition-transform in-data-[panel-open]:rotate-90" />
      </CollapsibleTrigger>
      <CollapsibleContent className="px-3 pb-3 text-sm text-muted-foreground">
        Paquetería Estafeta · guía 8123 4567 · llega el jueves.
      </CollapsibleContent>
    </Collapsible>
  )
}
