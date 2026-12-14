import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight, BookOpen, Accessibility, Moon, Palette, Smartphone, Package, Layers } from "lucide-react"
import { Button } from "rgf-ds"

import { CodeBlock, CopyButton } from "../components/code-block"
import { SiteFooter } from "../components/site-footer"
import { SiteHeader } from "../components/site-header"
import { categories, docs, docsBySlug, getExamples } from "../lib/registry"
import { installCommand, site } from "../lib/site"

function Demo({ slug, className = "" }: { slug: string; className?: string }) {
  const entry = docsBySlug[slug]
  const Example = getExamples(entry)[0].component
  return (
    <div className={`group/tile relative flex min-w-0 flex-col overflow-hidden rounded-xl border bg-site shadow-xs ${className}`}>
      <div className="flex flex-1 items-center justify-center overflow-x-auto p-5">
        <Example />
      </div>
      <Link
        to={`/componentes/${slug}`}
        className="flex items-center justify-between border-t px-4 py-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="font-medium">{entry.name}</span>
        <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover/tile:opacity-100" />
      </Link>
    </div>
  )
}

const features = [
  { icon: Layers, title: `${docs.length} componentes`, text: "Desde un botón hasta tablas de datos completas, en " + categories.length + " categorías." },
  { icon: Accessibility, title: "Accesible", text: "Construido sobre Base UI: foco, teclado y ARIA resueltos por ti." },
  { icon: Moon, title: "Claro y oscuro", text: "Tokens semánticos que cambian solos con el tema, sin clases extra." },
  { icon: Palette, title: "Tu marca", text: "Acentos, color de navegación y tamaño de fuente configurables." },
  { icon: Smartphone, title: "Móvil primero", text: "Tablas, modales y filtros pensados para pantallas chicas." },
  { icon: Package, title: "Tree-shakeable", text: "ESM por módulo, tipos incluidos y CSS precompilado o con Tailwind v4." },
]

const usage = `import { Button, Card, CardContent, StatusPill } from "${site.packageName}"

export function Pedido() {
  return (
    <Card>
      <CardContent className="flex items-center gap-3">
        <StatusPill tone="success">Pagado</StatusPill>
        <Button className="ml-auto">Ver detalle</Button>
      </CardContent>
    </Card>
  )
}`

export function HomePage() {
  const Table = getExamples(docsBySlug["data-table-shell"])[0].component
  return (
    <div className="min-h-svh">
      <SiteHeader wide={false} />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] opacity-70"
        />
        <div className="relative mx-auto max-w-4xl px-4 pt-20 pb-16 text-center md:px-6 md:pt-28">
          <Link
            to="/docs/novedades"
            className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border bg-site py-1 pr-3 pl-1 text-xs text-muted-foreground shadow-xs transition-colors hover:text-foreground"
          >
            <span className="rounded-full bg-foreground px-2 py-0.5 font-medium text-background">Nuevo</span>
            Novedades de la v{site.version}
            <ArrowRight className="size-3" />
          </Link>
          <h1 className="font-heading text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance md:text-[4.25rem]">
            Componentes para paneles que se sienten bien
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Un design system de React con componentes accesibles, tokens y patrones listos para producción.
            Instálalo con npm y hazlo tuyo.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" nativeButton={false} render={<Link to="/docs/instalacion" />} className="h-10 px-5">
              Empezar
              <ArrowRight data-icon="inline-end" />
            </Button>
            <div className="flex h-10 items-center gap-3 rounded-lg border bg-site pr-1.5 pl-4 font-mono text-sm shadow-xs">
              <span className="text-muted-foreground select-none">$</span>
              {installCommand}
              <CopyButton value={installCommand} className="text-muted-foreground hover:bg-foreground/5 hover:text-foreground" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Mosaico de componentes en vivo ── */}
      <section className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="canvas-dots rounded-2xl border p-3 md:p-4">
          <div className="grid gap-3 md:grid-cols-6 md:gap-4">
            <Demo slug="card" className="md:col-span-2" />
            <Demo slug="chart" className="md:col-span-4" />
            <Demo slug="date-range-picker" className="md:col-span-2" />
            <Demo slug="status-pill" className="md:col-span-2" />
            <Demo slug="input-otp" className="md:col-span-2" />
            <Demo slug="alert" className="md:col-span-3" />
            <Demo slug="field" className="md:col-span-3" />
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Todo lo de arriba es interactivo: son los componentes reales del paquete.</p>
      </section>

      {/* ── Características ── */}
      <section className="mx-auto max-w-6xl px-4 pt-28 md:px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">Por qué RGF DS</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
            Lo aburrido ya está resuelto, para que te enfoques en tu producto
          </h2>
        </div>
        <div className="mt-12 grid overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="-mt-px -ml-px border-t border-l p-7">
              <f.icon className="size-5" strokeWidth={1.75} />
              <p className="mt-5 font-medium">{f.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Uso ── */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-28 md:px-6 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="eyebrow">Empieza en minutos</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
            Instala, importa y construye
          </h2>
          <ol className="mt-8 space-y-6">
            {[
              ["Instala el paquete", `${installCommand} — React 19 y, si quieres, Tailwind CSS v4.`],
              ["Importa los estilos", "Un import de CSS con los tokens del tema, claro y oscuro."],
              ["Usa los componentes", "Todo sale de un solo paquete, con tipos de TypeScript."],
            ].map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs">{i + 1}</span>
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Button variant="outline" className="mt-8" nativeButton={false} render={<Link to="/docs/instalacion" />}>
            Guía de instalación
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <CodeBlock code={usage} title="pedido.tsx" />
      </section>

      {/* ── Patrón completo ── */}
      <section className="mx-auto max-w-6xl px-4 pt-28 md:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Patrones</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
              Pantallas completas, no solo piezas
            </h2>
            <p className="mt-3 text-muted-foreground">
              DataTable trae métricas, filtros, búsqueda, orden, selección y paginación en un solo componente.
            </p>
          </div>
          <Button variant="ghost" nativeButton={false} render={<Link to="/componentes/data-table-shell" />}>
            Ver DataTable
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <div className="mt-10 rounded-2xl border bg-background p-3 shadow-sm md:p-5">
          <Table />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto max-w-6xl px-4 py-28 md:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-foreground px-6 py-16 text-center text-background md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.07]"
          />
          <h2 className="relative font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
            Construye tu próximo panel con RGF DS
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-background/70">Gratis, de código abierto y con licencia MIT.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" variant="secondary" nativeButton={false} render={<Link to="/docs/instalacion" />} className="h-10 px-5">
              Empezar ahora
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="ghost"
              nativeButton={false}
              render={<a href={site.storybook} />}
              className="h-10 px-5 text-background hover:bg-background/10 hover:text-background"
            >
              <BookOpen data-icon="inline-start" />
              Storybook
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
