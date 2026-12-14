import { Sparkline } from "rgf-ds"

export default function SparklineDemo() {
  return (
    <div className="flex items-center gap-8">
      <div className="grid gap-1">
        <span className="text-xs text-muted-foreground">Pedidos</span>
        <div className="flex items-center gap-3">
          <span className="font-heading text-2xl font-semibold tabular-nums">128</span>
          <Sparkline data={[4, 6, 5, 8, 7, 10, 12, 11, 14]} />
        </div>
      </div>
      <div className="grid gap-1">
        <span className="text-xs text-muted-foreground">Interactiva</span>
        <Sparkline interactive data={[12, 9, 11, 8, 10, 7, 9, 6]} formatValue={(v) => `${v} pedidos`} />
      </div>
    </div>
  )
}
