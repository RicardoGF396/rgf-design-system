import {
  StatusPill,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "rgf-ds"

const pedidos = [
  { id: "#1042", cliente: "Ana Martínez", total: "$1,250.00", estado: "Pagado" },
  { id: "#1041", cliente: "Diego Sánchez", total: "$980.50", estado: "Pendiente" },
  { id: "#1040", cliente: "Lucía Herrera", total: "$3,410.00", estado: "Enviado" },
]

const tono = { Pagado: "success", Pendiente: "warning", Enviado: "info" } as const

// Tabla estándar: className="data-table" aplica el estilo del sistema.
export default function TableDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl ring-1 ring-foreground/10">
      <Table className="data-table">
        <TableHeader>
          <TableRow>
            <TableHead>Pedido</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pedidos.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="font-medium text-foreground">{p.id}</TableCell>
              <TableCell>{p.cliente}</TableCell>
              <TableCell>
                <StatusPill tone={tono[p.estado as keyof typeof tono]} resolved={p.estado === "Pagado"}>
                  {p.estado}
                </StatusPill>
              </TableCell>
              <TableCell className="text-right tabular-nums">{p.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
