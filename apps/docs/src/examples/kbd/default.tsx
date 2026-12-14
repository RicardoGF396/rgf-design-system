import { Kbd, KbdGroup } from "rgf-ds"

export default function KbdDemo() {
  return (
    <p className="text-sm text-muted-foreground">
      Open search with{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  )
}
