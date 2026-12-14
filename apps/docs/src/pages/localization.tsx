import { useState } from "react"
import {
  Button,
  DateFilter,
  DatePicker,
  DateRangePicker,
  LocaleProvider,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PeriodFilter,
  useLocale,
  type DateRangeValue,
  type LocaleName,
} from "rgf-ds"

import { CodeBlock } from "../components/code-block"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"
import { site } from "../lib/site"

function LocaleDemo() {
  const msg = useLocale()
  const [date, setDate] = useState<string | null>("2026-11-05")
  const [range, setRange] = useState<DateRangeValue>({ from: "2026-11-28", to: "2026-12-05" })
  const [period, setPeriod] = useState("7d")
  const [filterPeriod, setFilterPeriod] = useState<string | null>("30d")
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <DatePicker value={date} onChange={setDate} />
      <DateRangePicker value={range} onChange={setRange} size="default" className="w-full" />
      <div className="flex items-center gap-2 rounded-lg px-2 ring-1 ring-foreground/10">
        <PeriodFilter value={period} onValueChange={setPeriod} />
        <span className="ml-auto text-xs text-muted-foreground">{msg.dataTable.pageOf(2, 8)}</span>
        <DateFilter period={filterPeriod} onPeriodChange={setFilterPeriod} />
      </div>
      <Pagination className="justify-start sm:justify-end">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export function LocalizationPage() {
  const [locale, setLocale] = useState<LocaleName>("es")
  const pkg = site.packageName
  return (
    <DocPage>
      <PageHeader
        eyebrow="Get started"
        title="Localization"
        description="Built-in labels, aria-labels, placeholders, date formats and calendars follow one locale. English by default, Spanish built in, any other language with your own messages."
      />

      <h2>Try it</h2>
      <p>These are the real components. Switch the locale: every built-in text, date format and calendar changes.</p>
      <div className="not-prose my-5 overflow-hidden rounded-xl border">
        <div className="flex items-center gap-1 border-b bg-site-subtle px-2 py-1.5">
          {(["en", "es"] as const).map((l) => (
            <Button key={l} size="sm" variant={locale === l ? "secondary" : "ghost"} onClick={() => setLocale(l)}>
              {l === "en" ? "English" : "Español"}
            </Button>
          ))}
          <code className="ml-auto pr-2 font-mono text-xs text-muted-foreground">{`locale="${locale}"`}</code>
        </div>
        <div className="canvas-dots p-6">
          <LocaleProvider locale={locale}>
            <LocaleDemo />
          </LocaleProvider>
        </div>
      </div>

      <h2>Setup</h2>
      <p>
        Wrap your app once. Without a <code>LocaleProvider</code>, components use English.
      </p>
      <CodeBlock
        code={`import { LocaleProvider, ThemeProvider } from "${pkg}"

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider locale="es">
      <ThemeProvider defaultTheme="light">{children}</ThemeProvider>
    </LocaleProvider>
  )
}`}
      />

      <h2>Override some texts</h2>
      <p>
        <code>messages</code> replaces only what you pass, on top of the chosen locale. Text props on a component (
        <code>placeholder</code>, <code>searchPlaceholder</code>, <code>title</code>…) always win over the locale.
      </p>
      <CodeBlock
        code={`<LocaleProvider
  locale="es"
  messages={{
    dataTable: {
      search: "Buscar pedido o cliente",
      selected: (n, total, entity) => \`\${n} de \${total} \${entity} marcados\`,
    },
  }}
>`}
      />

      <h2>Another language</h2>
      <p>
        Pass a complete <code>Messages</code> object. Start from a built-in one so TypeScript tells you what is missing; the calendar
        takes any locale from <code>react-day-picker/locale</code>.
      </p>
      <CodeBlock
        code={`import { locales, type Messages } from "${pkg}"
import { pt } from "react-day-picker/locale"

const ptBR: Messages = {
  ...locales.en,
  code: "pt-BR",
  dayPicker: pt,
  common: { ...locales.en.common, loading: "Carregando", close: "Fechar" /* … */ },
  // …
}

<LocaleProvider locale={ptBR}>`}
      />

      <h2>In your own components</h2>
      <p>
        <code>useLocale()</code> returns the active messages, including the date formatters, so your screens format dates the same way
        as the components.
      </p>
      <CodeBlock
        code={`import { useLocale, usePeriodItems } from "${pkg}"

function DeliveryDate({ date }: { date: Date }) {
  const msg = useLocale()
  return <span>{msg.formatDate(date)}</span> // "Nov 5, 2026" · "5 nov 2026"
}

const periods = usePeriodItems() // { hoy: "Today", "7d": "Last 7 days", … }`}
      />

      <h2>What stays the same</h2>
      <ul>
        <li>
          Option <strong className="text-foreground">values</strong> are stable keys and do not change with the locale: periods (
          <code>hoy</code>, <code>7d</code>, <code>30d</code>, <code>mes</code>), accents (<code>azul</code>, <code>verde</code>…) and nav
          colors (<code>oscuro</code>, <code>pizarra</code>…). Their labels are in <code>msg.period</code>, <code>msg.accents</code>,{" "}
          <code>msg.navColors</code> and <code>msg.fontSizes</code>.
        </li>
        <li>Texts you pass as props or children are yours: the locale never translates them.</li>
      </ul>
    </DocPage>
  )
}
