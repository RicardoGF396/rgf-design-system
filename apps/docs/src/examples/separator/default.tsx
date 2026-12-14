import { Separator } from "rgf-ds"

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm text-sm">
      <p className="font-medium">RGF DS</p>
      <p className="text-muted-foreground">Design system de React.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Componentes</span>
        <Separator orientation="vertical" />
        <span>Storybook</span>
      </div>
    </div>
  )
}
