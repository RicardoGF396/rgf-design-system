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

// Details without leaving the page.
export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>View order</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Order #1042</SheetTitle>
          <SheetDescription>Ana Martínez · 3 items</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status</span>
            <StatusPill tone="success" resolved>Paid</StatusPill>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total</span>
            <span className="font-medium tabular-nums">$1,250.00</span>
          </div>
        </div>
        <SheetFooter>
          <Button>Mark as shipped</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
