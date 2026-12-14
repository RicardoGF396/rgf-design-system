import { useState, type ComponentType } from "react"
import { Code2, Eye } from "lucide-react"
import { cn } from "rgf-ds"

import { CodeBlock, CopyButton } from "./code-block"

// Vista previa en vivo + código fuente del ejemplo (el mismo archivo).
export function ComponentPreview({
  component: Example,
  code,
  className,
  align = "center",
}: {
  component: ComponentType
  code: string
  className?: string
  align?: "center" | "start"
}) {
  const [view, setView] = useState<"preview" | "code">("preview")
  const tab = (value: typeof view, Icon: typeof Eye, label: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={view === value}
      onClick={() => setView(value)}
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
        view === value && "bg-background text-foreground shadow-xs ring-1 ring-foreground/10"
      )}
    >
      <Icon className="size-3.5" />
      {label}
    </button>
  )

  return (
    <div className="not-prose overflow-hidden rounded-xl border bg-site">
      <div className="flex items-center gap-1 border-b bg-site-subtle px-2 py-1.5">
        <div role="tablist" className="flex gap-1">
          {tab("preview", Eye, "Vista previa")}
          {tab("code", Code2, "Código")}
        </div>
        <CopyButton
          value={code.trimEnd()}
          className="ml-auto text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
        />
      </div>
      {view === "preview" ? (
        <div
          className={cn(
            "canvas-dots flex min-h-64 w-full overflow-x-auto p-6 md:p-10",
            align === "center" ? "items-center justify-center" : "items-start",
            className
          )}
        >
          <Example />
        </div>
      ) : (
        <CodeBlock code={code} bare className="rounded-none border-0 shadow-none" />
      )}
    </div>
  )
}
