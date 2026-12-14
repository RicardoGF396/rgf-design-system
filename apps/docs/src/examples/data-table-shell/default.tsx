import { Pencil, Trash2 } from "lucide-react"
import {
  DataTableShell,
  DropdownMenuGroup,
  DropdownMenuItem,
  StatusPill,
  type DataColumn,
  toast,
} from "rgf-ds"

type Order = {
  id: string
  customer: string
  status: "paid" | "pending" | "shipped" | "cancelled"
  total: number
  date: string
}

const orders: Order[] = Array.from({ length: 42 }, (_, i) => ({
  id: `#${1100 - i}`,
  customer: ["Ana Martínez", "Diego Sánchez", "Lucía Herrera", "Jorge Ruiz", "Sofía Torres"][i % 5],
  status: (["paid", "pending", "shipped", "paid", "cancelled"] as const)[i % 5],
  total: Math.round(((i * 7919) % 5000) + 250),
  date: `2026-11-${String(30 - (i % 28)).padStart(2, "0")}`,
}))

const statuses = {
  paid: { label: "Paid", tone: "success", resolved: true },
  pending: { label: "Pending", tone: "warning", resolved: false },
  shipped: { label: "Shipped", tone: "info", resolved: false },
  cancelled: { label: "Cancelled", tone: "critical", resolved: true },
} as const

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" })

const columns: DataColumn<Order>[] = [
  { key: "customer", label: "Customer", cell: (r) => r.customer, sort: (r) => r.customer },
  {
    key: "status",
    label: "Status",
    cell: (r) => (
      <StatusPill tone={statuses[r.status].tone} resolved={statuses[r.status].resolved}>
        {statuses[r.status].label}
      </StatusPill>
    ),
    sort: (r) => statuses[r.status].label,
  },
  { key: "date", label: "Date", cell: (r) => r.date, sort: (r) => r.date },
  {
    key: "total",
    label: "Total",
    headClass: "text-right",
    cellClass: "text-right tabular-nums",
    cell: (r) => money(r.total),
    sort: (r) => r.total,
  },
]

// Full listing recipe: metrics, grouped filter, search, date filter,
// configurable columns, column sorting, selection and pagination.
export default function DataTableShellDemo() {
  return (
    <div className="flex h-[38rem] w-full flex-col">
      <DataTableShell<Order>
        storageKey="docs-orders"
        metrics={[
          { label: "Orders", value: "42", spark: [3, 5, 4, 6, 8, 7, 9] },
          { label: "Sales", value: money(98450), spark: [10, 12, 9, 14, 13, 16, 18] },
          { label: "Average ticket", value: money(2344), spark: [8, 7, 9, 8, 10, 9, 11] },
        ]}
        filterItems={{
          all: "All",
          paid: "Paid",
          pending: "Pending",
          shipped: "Shipped",
          cancelled: "Cancelled",
        }}
        filterGroups={[{ label: "Status", keys: ["paid", "pending", "shipped", "cancelled"] }]}
        matchesFilter={(r, f) => f === "all" || r.status === f}
        matchesSearch={(r, q) => `${r.id} ${r.customer}`.toLowerCase().includes(q.toLowerCase())}
        searchPlaceholder="Search order or customer"
        primaryHeader="Order"
        primaryCell={(r) => <span className="font-medium text-foreground">{r.id}</span>}
        primarySort={(r) => r.id}
        columns={columns}
        rows={orders}
        getRowId={(r) => r.id}
        isRowCancelled={(r) => r.status === "cancelled"}
        onRowClick={(r) => toast(`Open ${r.id}`)}
        rowActions={() => (
          <DropdownMenuGroup>
            <DropdownMenuItem><Pencil /> Edit</DropdownMenuItem>
            <DropdownMenuItem variant="destructive"><Trash2 /> Delete</DropdownMenuItem>
          </DropdownMenuGroup>
        )}
        entityPlural="orders"
        mobileCard={(r) => (
          <div className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="font-medium">{r.id} · {r.customer}</p>
              <p className="text-sm text-muted-foreground">{r.date}</p>
            </div>
            <span className="tabular-nums">{money(r.total)}</span>
          </div>
        )}
      />
    </div>
  )
}
