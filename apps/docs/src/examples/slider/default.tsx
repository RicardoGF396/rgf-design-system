import { useState } from "react"
import { Slider } from "rgf-ds"

export default function SliderDemo() {
  const [value, setValue] = useState([40])
  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Descuento</span>
        <span className="font-medium tabular-nums">{value[0]}%</span>
      </div>
      <Slider value={value} onValueChange={(v) => setValue(v as number[])} max={100} step={5} />
    </div>
  )
}
