import { Plus } from "lucide-react"
import { useState } from "react"
import { Button, PageActions, PageActionsProvider } from "rgf-ds"

// La página: declara su acción principal sin saber dónde se pinta.
function PedidosPage() {
  return (
    <>
      <PageActions>
        <Button size="sm">
          <Plus />
          Nuevo pedido
        </Button>
      </PageActions>
      <p className="text-sm text-muted-foreground">Contenido de la página…</p>
    </>
  )
}

// El layout: reserva el hueco del header y lo comparte con las páginas.
export default function PageActionsDemo() {
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  return (
    <div className="w-full max-w-lg rounded-lg ring-1 ring-foreground/10">
      <header className="flex items-center justify-between gap-4 border-b px-4 py-3">
        <h2 className="font-medium">Pedidos</h2>
        <div ref={setSlot} className="flex items-center gap-2" />
      </header>
      <div className="p-4">
        <PageActionsProvider value={slot}>
          <PedidosPage />
        </PageActionsProvider>
      </div>
    </div>
  )
}
