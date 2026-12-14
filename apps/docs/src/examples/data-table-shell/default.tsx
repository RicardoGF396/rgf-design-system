import { Pencil, Trash2 } from "lucide-react"
import {
  DataTableShell,
  DropdownMenuGroup,
  DropdownMenuItem,
  StatusPill,
  type DataColumn,
  toast,
} from "rgf-ds"

type Pedido = {
  id: string
  cliente: string
  estado: "pagado" | "pendiente" | "enviado" | "cancelado"
  total: number
  fecha: string
}

const pedidos: Pedido[] = Array.from({ length: 42 }, (_, i) => ({
  id: `#${1100 - i}`,
  cliente: ["Ana Martínez", "Diego Sánchez", "Lucía Herrera", "Jorge Ruiz", "Sofía Torres"][i % 5],
  estado: (["pagado", "pendiente", "enviado", "pagado", "cancelado"] as const)[i % 5],
  total: Math.round(((i * 7919) % 5000) + 250),
  fecha: `2026-11-${String(30 - (i % 28)).padStart(2, "0")}`,
}))

const estados = {
  pagado: { label: "Pagado", tone: "success", resolved: true },
  pendiente: { label: "Pendiente", tone: "warning", resolved: false },
  enviado: { label: "Enviado", tone: "info", resolved: false },
  cancelado: { label: "Cancelado", tone: "critical", resolved: true },
} as const

const money = (n: number) =>
  n.toLocaleString("es-MX", { style: "currency", currency: "MXN" })

const columns: DataColumn<Pedido>[] = [
  { key: "cliente", label: "Cliente", cell: (r) => r.cliente, sort: (r) => r.cliente },
  {
    key: "estado",
    label: "Estado",
    cell: (r) => (
      <StatusPill tone={estados[r.estado].tone} resolved={estados[r.estado].resolved}>
        {estados[r.estado].label}
      </StatusPill>
    ),
    sort: (r) => estados[r.estado].label,
  },
  { key: "fecha", label: "Fecha", cell: (r) => r.fecha, sort: (r) => r.fecha },
  {
    key: "total",
    label: "Total",
    headClass: "text-right",
    cellClass: "text-right tabular-nums",
    cell: (r) => money(r.total),
    sort: (r) => r.total,
  },
]

// Receta completa de listado: métricas, filtro agrupado, búsqueda, filtro de
// fecha, columnas configurables, orden por columna, selección y paginación.
export default function DataTableShellDemo() {
  return (
    <div className="flex h-[38rem] w-full flex-col">
      <DataTableShell<Pedido>
        storageKey="docs-pedidos"
        metrics={[
          { label: "Pedidos", value: "42", spark: [3, 5, 4, 6, 8, 7, 9] },
          { label: "Ventas", value: money(98450), spark: [10, 12, 9, 14, 13, 16, 18] },
          { label: "Ticket promedio", value: money(2344), spark: [8, 7, 9, 8, 10, 9, 11] },
        ]}
        filterItems={{
          todos: "Todos",
          pagado: "Pagados",
          pendiente: "Pendientes",
          enviado: "Enviados",
          cancelado: "Cancelados",
        }}
        filterGroups={[{ label: "Estatus", keys: ["pagado", "pendiente", "enviado", "cancelado"] }]}
        matchesFilter={(r, f) => f === "todos" || r.estado === f}
        matchesSearch={(r, q) => `${r.id} ${r.cliente}`.toLowerCase().includes(q.toLowerCase())}
        searchPlaceholder="Buscar pedido o cliente"
        primaryHeader="Pedido"
        primaryCell={(r) => <span className="font-medium text-foreground">{r.id}</span>}
        primarySort={(r) => r.id}
        columns={columns}
        rows={pedidos}
        getRowId={(r) => r.id}
        isRowCancelled={(r) => r.estado === "cancelado"}
        onRowClick={(r) => toast(`Abrir ${r.id}`)}
        rowActions={() => (
          <DropdownMenuGroup>
            <DropdownMenuItem><Pencil /> Editar</DropdownMenuItem>
            <DropdownMenuItem variant="destructive"><Trash2 /> Eliminar</DropdownMenuItem>
          </DropdownMenuGroup>
        )}
        entityPlural="pedidos"
        mobileCard={(r) => (
          <div className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="font-medium">{r.id} · {r.cliente}</p>
              <p className="text-sm text-muted-foreground">{r.fecha}</p>
            </div>
            <span className="tabular-nums">{money(r.total)}</span>
          </div>
        )}
      />
    </div>
  )
}
