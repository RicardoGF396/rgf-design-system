import {
  StatusPill,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "rgf-ds"

const orders = [
  { id: "#1042", customer: "Ana Martínez", total: "$1,250.00", status: "Paid" },
  { id: "#1041", customer: "Diego Sánchez", total: "$980.50", status: "Pending" },
  { id: "#1040", customer: "Lucía Herrera", total: "$3,410.00", status: "Shipped" },
]

const tone = { Paid: "success", Pending: "warning", Shipped: "info" } as const

// Standard table: className="data-table" applies the system styles.
export default function TableDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl ring-1 ring-foreground/10">
      <Table className="data-table">
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((o) => (
            <TableRow key={o.id}>
              <TableCell className="font-medium text-foreground">{o.id}</TableCell>
              <TableCell>{o.customer}</TableCell>
              <TableCell>
                <StatusPill tone={tone[o.status as keyof typeof tone]} resolved={o.status === "Paid"}>
                  {o.status}
                </StatusPill>
              </TableCell>
              <TableCell className="text-right tabular-nums">{o.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
