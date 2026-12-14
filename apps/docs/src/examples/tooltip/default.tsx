import { Plus } from "lucide-react"
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "rgf-ds"

// Envuelve tu app en <TooltipProvider> una sola vez.
export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Agregar" />}>
        <Plus />
      </TooltipTrigger>
      <TooltipContent>Agregar a la biblioteca</TooltipContent>
    </Tooltip>
  )
}
