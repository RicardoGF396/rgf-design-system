import { StatusPill } from "rgf-ds"

// Estándar semáforo: el tono comunica el significado, no la página.
export default function StatusPillDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill tone="success" resolved>Pagado</StatusPill>
      <StatusPill tone="info">Enviado</StatusPill>
      <StatusPill tone="warning">Pendiente</StatusPill>
      <StatusPill tone="critical">Vencido</StatusPill>
      <StatusPill tone="neutral" resolved>No aplica</StatusPill>
    </div>
  )
}
