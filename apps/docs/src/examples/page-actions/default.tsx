import { Plus } from "lucide-react"
import { useState } from "react"
import { Button, PageActions, PageActionsProvider } from "rgf-ds"

// The page: declares its primary action without knowing where it renders.
function OrdersPage() {
  return (
    <>
      <PageActions>
        <Button size="sm">
          <Plus />
          New order
        </Button>
      </PageActions>
      <p className="text-sm text-muted-foreground">Page content…</p>
    </>
  )
}

// The layout: reserves the header slot and shares it with the pages.
export default function PageActionsDemo() {
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  return (
    <div className="w-full max-w-lg rounded-lg ring-1 ring-foreground/10">
      <header className="flex items-center justify-between gap-4 border-b px-4 py-3">
        <h2 className="font-medium">Orders</h2>
        <div ref={setSlot} className="flex items-center gap-2" />
      </header>
      <div className="p-4">
        <PageActionsProvider value={slot}>
          <OrdersPage />
        </PageActionsProvider>
      </div>
    </div>
  )
}
