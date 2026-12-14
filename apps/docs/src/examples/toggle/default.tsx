import { Bold, Italic } from "lucide-react"
import { Toggle } from "rgf-ds"

export default function ToggleDemo() {
  return (
    <div className="flex gap-2">
      <Toggle aria-label="Bold">
        <Bold />
      </Toggle>
      <Toggle variant="outline" aria-label="Italic" defaultPressed>
        <Italic />
      </Toggle>
    </div>
  )
}
