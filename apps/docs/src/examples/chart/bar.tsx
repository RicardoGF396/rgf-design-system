import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "rgf-ds/chart"

const data = [
  { mes: "Ene", tienda: 186, online: 80 },
  { mes: "Feb", tienda: 305, online: 200 },
  { mes: "Mar", tienda: 237, online: 120 },
  { mes: "Abr", tienda: 173, online: 190 },
  { mes: "May", tienda: 209, online: 130 },
  { mes: "Jun", tienda: 214, online: 140 },
]

// Los colores salen de los tokens --chart-1 … --chart-5.
const config = {
  tienda: { label: "Tienda", color: "var(--chart-1)" },
  online: { label: "En línea", color: "var(--chart-2)" },
} satisfies ChartConfig

export default function ChartBar() {
  return (
    <ChartContainer config={config} className="min-h-60 w-full max-w-xl">
      <BarChart data={data} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="mes" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="tienda" fill="var(--color-tienda)" radius={4} />
        <Bar dataKey="online" fill="var(--color-online)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
