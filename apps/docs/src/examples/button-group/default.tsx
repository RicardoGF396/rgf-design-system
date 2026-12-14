import { ChevronDown } from "lucide-react"
import { Button, ButtonGroup } from "rgf-ds"

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline" size="icon" aria-label="More options">
        <ChevronDown />
      </Button>
    </ButtonGroup>
  )
}
