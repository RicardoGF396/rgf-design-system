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

// Empty list: never a blank table.
export default function EmptyDemo() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <PackageOpen />
        </EmptyMedia>
        <EmptyTitle>No products yet</EmptyTitle>
        <EmptyDescription>Add your first product to start selling.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <Plus data-icon="inline-start" />
          Add product
        </Button>
      </EmptyContent>
    </Empty>
  )
}
