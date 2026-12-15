import { Badge } from "rgf-ds"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>New</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">v0.4.1</Badge>
      <Badge variant="destructive">Overdue</Badge>
    </div>
  )
}
