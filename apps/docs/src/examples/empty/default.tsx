import { PackageOpen, Plus } from "lucide-react"
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "rgf-ds"

// Lista vacía: nunca una tabla en blanco.
export default function EmptyDemo() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <PackageOpen />
        </EmptyMedia>
        <EmptyTitle>Aún no hay productos</EmptyTitle>
        <EmptyDescription>Agrega tu primer producto para empezar a vender.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <Plus data-icon="inline-start" />
          Agregar producto
        </Button>
      </EmptyContent>
    </Empty>
  )
}
