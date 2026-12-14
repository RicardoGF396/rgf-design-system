import { CodeBlock } from "../components/code-block"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"

const groups: { title: string; tokens: [string, string][] }[] = [
  {
    title: "Base",
    tokens: [
      ["background", "Page background"],
      ["foreground", "Main text"],
      ["card", "Cards and surfaces"],
      ["popover", "Menus and popovers"],
      ["primary", "Primary action"],
      ["secondary", "Secondary action"],
      ["muted", "Subtle backgrounds"],
      ["muted-foreground", "Secondary text"],
      ["accent", "Hover / selection"],
      ["border", "Borders"],
      ["input", "Input border"],
      ["ring", "Focus"],
    ],
  },
  {
    title: "Semantic",
    tokens: [
      ["destructive", "Error, delete"],
      ["success", "Success, paid"],
      ["warning", "Warning, pending"],
      ["info", "Informational, in transit"],
    ],
  },
  {
    title: "Status (pills)",
    tokens: [
      ["badge-success", "Positive"],
      ["badge-info", "In transit"],
      ["badge-warning", "Needs attention"],
      ["badge-critical", "Negative / urgent"],
      ["badge-neutral", "Resolved / not applicable"],
    ],
  },
  {
    title: "Charts",
    tokens: [1, 2, 3, 4, 5].map((n) => [`chart-${n}`, `Series ${n}`] as [string, string]),
  },
  {
    title: "Navigation",
    tokens: [
      ["sidebar", "Sidebar background"],
      ["sidebar-foreground", "Sidebar text"],
      ["sidebar-accent", "Active item"],
    ],
  },
]

export function TokensPage() {
  return (
    <DocPage>
      <PageHeader eyebrow="Foundations" title="Design tokens" description="CSS variables in :root (light) and .dark (dark), exposed as Tailwind utilities. Switch the theme to see both." />

      {groups.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.tokens.map(([name, use]) => (
              <div key={name} className="flex items-center gap-3 rounded-xl bg-card p-3 ring-1 ring-foreground/10">
                <span className="size-10 shrink-0 rounded-lg ring-1 ring-foreground/10" style={{ background: `var(--${name})` }} />
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs text-foreground">--{name}</p>
                  <p className="text-xs text-muted-foreground">{use}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <h2>Typography</h2>
      <div className="space-y-3 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
        <p className="font-heading text-4xl font-semibold tracking-tight">Inter Display · Headings</p>
        <p className="text-base">Inter · Interface text, legible at small sizes.</p>
        <p className="text-sm text-muted-foreground">text-sm · muted-foreground for secondary text</p>
        <p className="font-mono text-sm">font-mono · 0123456789</p>
      </div>

      <h2>Radii</h2>
      <div className="flex flex-wrap gap-4">
        {["sm", "md", "lg", "xl", "2xl"].map((r) => (
          <div key={r} className="flex flex-col items-center gap-2 text-xs text-muted-foreground">
            <span className="size-16 bg-primary" style={{ borderRadius: `var(--radius-${r})` }} />
            rounded-{r}
          </div>
        ))}
      </div>

      <h2>Usage</h2>
      <p>Pages only use utilities, never raw colors.</p>
      <CodeBlock code={`// ✅ Do\n<div className="bg-card text-muted-foreground border rounded-lg" />\n\n// ❌ Don't\n<div className="bg-white text-zinc-500 rounded-[7px]" />`} />
    </DocPage>
  )
}
