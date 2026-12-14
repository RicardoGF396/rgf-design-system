import { Plus } from "lucide-react"
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "rgf-ds"

// Wrap your app in <TooltipProvider> once.
export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Add" />}>
        <Plus />
      </TooltipTrigger>
      <TooltipContent>Add to library</TooltipContent>
    </Tooltip>
  )
}
