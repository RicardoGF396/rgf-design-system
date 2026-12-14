import { CodeBlock } from "../components/code-block"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"

const groups: { title: string; tokens: [string, string][] }[] = [
  {
    title: "Base",
    tokens: [
      ["background", "Fondo de página"],
      ["foreground", "Texto principal"],
      ["card", "Tarjetas y superficies"],
      ["popover", "Menús y popovers"],
      ["primary", "Acción principal"],
      ["secondary", "Acción secundaria"],
      ["muted", "Fondos suaves"],
      ["muted-foreground", "Texto secundario"],
      ["accent", "Hover / selección"],
      ["border", "Bordes"],
      ["input", "Borde de inputs"],
      ["ring", "Foco"],
    ],
  },
  {
    title: "Semánticos",
    tokens: [
      ["destructive", "Error, eliminar"],
      ["success", "Éxito, pagado"],
      ["warning", "Advertencia, pendiente"],
      ["info", "Informativo, en tránsito"],
    ],
  },
  {
    title: "Estados (pastillas)",
    tokens: [
      ["badge-success", "Positivo"],
      ["badge-info", "En tránsito"],
      ["badge-warning", "Requiere atención"],
      ["badge-critical", "Negativo / urgente"],
      ["badge-neutral", "Resuelto / no aplica"],
    ],
  },
  {
    title: "Gráficas",
    tokens: [1, 2, 3, 4, 5].map((n) => [`chart-${n}`, `Serie ${n}`] as [string, string]),
  },
  {
    title: "Navegación",
    tokens: [
      ["sidebar", "Fondo del sidebar"],
      ["sidebar-foreground", "Texto del sidebar"],
      ["sidebar-accent", "Item activo"],
    ],
  },
]

export function TokensPage() {
  return (
    <DocPage>
      <PageHeader eyebrow="Fundamentos" title="Tokens de diseño" description="Variables CSS en :root (claro) y .dark (oscuro), expuestas como utilidades de Tailwind. Cambia el tema para ver ambos." />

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

      <h2>Tipografía</h2>
      <div className="space-y-3 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
        <p className="font-heading text-4xl font-semibold tracking-tight">Inter Display · Títulos</p>
        <p className="text-base">Inter · Texto de interfaz, legible en tamaños pequeños.</p>
        <p className="text-sm text-muted-foreground">text-sm · muted-foreground para texto secundario</p>
        <p className="font-mono text-sm">font-mono · 0123456789</p>
      </div>

      <h2>Radios</h2>
      <div className="flex flex-wrap gap-4">
        {["sm", "md", "lg", "xl", "2xl"].map((r) => (
          <div key={r} className="flex flex-col items-center gap-2 text-xs text-muted-foreground">
            <span className="size-16 bg-primary" style={{ borderRadius: `var(--radius-${r})` }} />
            rounded-{r}
          </div>
        ))}
      </div>

      <h2>Uso</h2>
      <p>Las páginas solo consumen utilidades; nunca colores directos.</p>
      <CodeBlock code={`// ✅ Bien\n<div className="bg-card text-muted-foreground border rounded-lg" />\n\n// ❌ Mal\n<div className="bg-white text-zinc-500 rounded-[7px]" />`} />
    </DocPage>
  )
}
