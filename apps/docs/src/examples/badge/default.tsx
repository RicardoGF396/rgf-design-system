import { Badge } from "rgf-ds"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Nuevo</Badge>
      <Badge variant="secondary">Borrador</Badge>
      <Badge variant="outline">v0.3.0</Badge>
      <Badge variant="destructive">Vencido</Badge>
    </div>
  )
}
