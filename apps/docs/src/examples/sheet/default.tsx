import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  StatusPill,
} from "rgf-ds"

// Detalle sin cambiar de página.
export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Ver pedido</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Pedido #1042</SheetTitle>
          <SheetDescription>Ana Martínez · 3 artículos</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Estado</span>
            <StatusPill tone="success" resolved>Pagado</StatusPill>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total</span>
            <span className="font-medium tabular-nums">$1,250.00</span>
          </div>
        </div>
        <SheetFooter>
          <Button>Marcar como enviado</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
