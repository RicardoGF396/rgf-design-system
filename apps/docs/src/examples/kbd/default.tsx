import { Kbd, KbdGroup } from "rgf-ds"

export default function KbdDemo() {
  return (
    <p className="text-sm text-muted-foreground">
      Abre el buscador con{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  )
}
