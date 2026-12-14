import { StatusPill } from "rgf-ds"

// Traffic-light standard: the tone conveys meaning, not the page.
export default function StatusPillDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill tone="success" resolved>Paid</StatusPill>
      <StatusPill tone="info">Shipped</StatusPill>
      <StatusPill tone="warning">Pending</StatusPill>
      <StatusPill tone="critical">Overdue</StatusPill>
      <StatusPill tone="neutral" resolved>Not applicable</StatusPill>
    </div>
  )
}
