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
  { month: "Jan", store: 186, online: 80 },
  { month: "Feb", store: 305, online: 200 },
  { month: "Mar", store: 237, online: 120 },
  { month: "Apr", store: 173, online: 190 },
  { month: "May", store: 209, online: 130 },
  { month: "Jun", store: 214, online: 140 },
]

// Colors come from the --chart-1 … --chart-5 tokens.
const config = {
  store: { label: "In store", color: "var(--chart-1)" },
  online: { label: "Online", color: "var(--chart-2)" },
} satisfies ChartConfig

export default function ChartBar() {
  return (
    <ChartContainer config={config} className="min-h-60 w-full max-w-xl">
      <BarChart data={data} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="store" fill="var(--color-store)" radius={4} />
        <Bar dataKey="online" fill="var(--color-online)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
