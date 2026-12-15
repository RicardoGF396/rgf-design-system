import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight, BookOpen, Accessibility, Moon, Palette, Smartphone, Package, Layers } from "lucide-react"
import { Button } from "rgf-ds"

import { CodeBlock, CopyButton } from "../components/code-block"
import { SiteFooter } from "../components/site-footer"
import { SiteHeader } from "../components/site-header"
import { categories, docs, docsBySlug, getExamples } from "../lib/registry"
import { methodSteps } from "../lib/method"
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
        to={`/components/${slug}`}
        className="flex items-center justify-between border-t px-4 py-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="font-medium">{entry.name}</span>
        <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover/tile:opacity-100" />
      </Link>
    </div>
  )
}

const features = [
  { icon: Layers, title: `${docs.length} components`, text: "From a button to full data tables, in " + categories.length + " categories." },
  { icon: Accessibility, title: "Accessible", text: "Built on Base UI: focus, keyboard and ARIA handled for you." },
  { icon: Moon, title: "Light and dark", text: "Semantic tokens that follow the theme, with no extra classes." },
  { icon: Palette, title: "Your brand", text: "Configurable accents, navigation color and font size." },
  { icon: Smartphone, title: "Mobile first", text: "Tables, dialogs and filters designed for small screens." },
  { icon: Package, title: "Tree-shakeable", text: "ESM per module, types included, and CSS precompiled or through Tailwind v4." },
]

const usage = `import { Button, Card, CardContent, StatusPill } from "${site.packageName}"

export function OrderRow() {
  return (
    <Card>
      <CardContent className="flex items-center gap-3">
        <StatusPill tone="success">Paid</StatusPill>
        <Button className="ml-auto">View details</Button>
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
            to="/docs/changelog"
            className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border bg-site py-1 pr-3 pl-1 text-xs text-muted-foreground shadow-xs transition-colors hover:text-foreground"
          >
            <span className="rounded-full bg-foreground px-2 py-0.5 font-medium text-background">New</span>
            What's new in v{site.version}
            <ArrowRight className="size-3" />
          </Link>
          <h1 className="font-heading text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance md:text-[4.25rem]">
            Components for panels that feel right
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            A React design system with accessible components, tokens and production-ready patterns for building
            panels.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" nativeButton={false} render={<Link to="/docs/installation" />} className="h-10 px-5">
              Get started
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

      {/* ── Live component mosaic ── */}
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
        <p className="mt-4 text-center text-xs text-muted-foreground">Everything above is interactive: these are the real components from the package.</p>
      </section>

      {/* ── Features ── */}
      <section className="mx-auto max-w-6xl px-4 pt-28 md:px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">Why RGF DS</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
            The boring parts are solved, so you can focus on your product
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

      {/* ── Usage ── */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-28 md:px-6 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="eyebrow">Start in minutes</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
            Install, import and build
          </h2>
          <ol className="mt-8 space-y-6">
            {[
              ["Install the package", `${installCommand}: React 19 and, optionally, Tailwind CSS v4.`],
              ["Import the styles", "One CSS import with the theme tokens, light and dark."],
              ["Use the components", "Everything comes from one package, with TypeScript types."],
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
          <Button variant="outline" className="mt-8" nativeButton={false} render={<Link to="/docs/installation" />}>
            Installation guide
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <CodeBlock code={usage} title="order-row.tsx" />
      </section>

      {/* ── Method (hidden while site.showMethod is false) ── */}
      {site.showMethod && (
      <section className="mx-auto max-w-6xl px-4 pt-28 md:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Method</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
              From a real problem to a shipped module
            </h2>
            <p className="mt-3 text-muted-foreground">
              Components are step 5 of 7. The RGF method starts earlier: understand the problem, choose the solution and write a
              spec that design, code and agents can all read.
            </p>
          </div>
          <Button variant="ghost" nativeButton={false} render={<Link to="/method" />}>
            Read the method
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {methodSteps.slice(0, 4).map((step) => (
            <li key={step.n} className="rounded-xl border bg-site p-5">
              <step.icon className="size-5" strokeWidth={1.75} />
              <p className="mt-4 font-mono text-xs text-muted-foreground">Step {step.n}</p>
              <p className="mt-1 font-medium">{step.title}</p>
              <p className="mt-1.5 font-mono text-xs text-muted-foreground">→ {step.output}</p>
            </li>
          ))}
        </ol>
      </section>
      )}

      {/* ── Full pattern ── */}
      <section className="mx-auto max-w-6xl px-4 pt-28 md:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Patterns</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
              Complete screens, not just pieces
            </h2>
            <p className="mt-3 text-muted-foreground">
              DataTable brings metrics, filters, search, sorting, selection and pagination in a single component.
            </p>
          </div>
          <Button variant="ghost" nativeButton={false} render={<Link to="/components/data-table-shell" />}>
            View DataTable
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
            Build your next panel with RGF DS
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-background/70">Free, open source and MIT licensed.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" variant="secondary" nativeButton={false} render={<Link to="/docs/installation" />} className="h-10 px-5">
              Get started now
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
