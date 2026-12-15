import { Link } from "react-router-dom"

import { CodeBlock } from "../components/code-block"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"
import { docs } from "../lib/registry"
import { site } from "../lib/site"

function Md({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)
  return <>{parts.map((p, i) => (p.startsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : p))}</>
}

const v050 = [
  "New `raised` utility: a subtle vertical gradient, a light inner highlight on the top edge and a short drop shadow. Buttons (primary, secondary, outline) and Card use it. Tune it per theme with `--raised-gloss`, `--raised-shade`, `--raised-highlight` and `--raised-drop`, or per component with `--gloss`, `--shade`, `--highlight` and `--drop`. `flat` turns it off.",
  "Fields (Input, Textarea, Select, InputGroup, Checkbox, Radio, InputOTP) have a solid background, the new `--field` token, instead of a translucent one, so they no longer show what is behind them. They get a 1px border and a very soft shadow.",
  "Button reduces the padding on the icon side automatically when it has an icon and a label, with no `data-icon` needed.",
  "Dark theme background is now `#060607`.",
]

const v041 = [
  "DataTableShell adds a 16px gap between the metrics and the table by itself, and skips the metrics card when `metrics` is empty.",
]

const v040 = [
  "Localization: `LocaleProvider` sets the language of every built-in text (labels, aria-labels, placeholders), date formats and calendars. English by default, Spanish built in (`locale=\"es\"`), and any other language with a `Messages` object.",
  "`useLocale()` gives your own screens the same messages and date formatters (`formatDate`, `formatRange`).",
  "`usePeriodItems()` returns the standard periods in the active locale. `PeriodFilter` and `DateFilter` use it when you don't pass `items`.",
  "DataTableShell sorts text with the active locale.",
]

const migration040 = `// Spanish apps: wrap the app once to keep every built-in text in Spanish.
import { LocaleProvider } from "rgf-ds"

<LocaleProvider locale="es">
  <App />
</LocaleProvider>

// If you passed periodItems explicitly, drop it (or use usePeriodItems()):
// the constant now has English labels.
<DataTableShell /* periodItems={periodItems} */ … />`

const v030 = [
  "Built-in toasts: `<Toaster />` and `toast()` no longer depend on sonner. They stack, expand on hover (or alt+T), pause their timers, dismiss with a swipe and support `toast.promise`.",
  "Built-in Command (no cmdk): filters and ranks by relevance, navigates with arrows, Home/End and Enter, with combobox and listbox ARIA roles.",
  "Chart moves to `rgf-ds/chart` and recharts becomes optional: install it only if you use charts.",
  "The package is down to 4 dependencies: Base UI, react-day-picker, input-otp and Inter.",
]

const migration = `// Before (0.2)
import { toast } from "sonner"
import { ChartContainer } from "rgf-ds"

// Now (0.3)
import { toast } from "rgf-ds"
import { ChartContainer } from "rgf-ds/chart" // and: npm install recharts`

const v020 = [
  "Fewer dependencies: `cn`, `class-variance-authority`, `lucide-react`, `tw-animate-css` and `date-fns` are no longer installed with the package; RGF DS now ships its own code for them.",
  "New built-in `cn`: joins classes and resolves Tailwind CSS v4 conflicts (last one wins); it never drops classes it does not recognize.",
  "New exported `variants()` (and the `VariantProps` type): build your own components with variants without installing anything else.",
  "Built-in icons in every component: you no longer need an icon library.",
  "Built-in enter and exit animations that respect the system's \"reduce motion\" setting.",
  "Spinner: accessible label (\"Cargando\").",
]

const general = [
  "Toaster follows the ThemeProvider theme (it used to be always light).",
  "Card uses the --card token again: dark mode no longer shows white cards.",
  "Providers are safe for SSR (Next.js) and for browsers with localStorage blocked.",
  "Every module ships with \"use client\" for the Next.js App Router.",
  "Tables: on mobile the pinned column no longer covers the rest when scrolling horizontally.",
  "--app-top / --app-bottom variables for app-like layouts on mobile.",
]

export function ChangelogPage() {
  const withFixes = docs.filter((d) => d.fixes)
  return (
    <DocPage>
      <PageHeader eyebrow={`v${site.version}`} title="Changelog" description="What changed in each version of RGF DS." />
      <h2>v0.5.0</h2>
      <ul>{v050.map((g) => <li key={g}><Md text={g} /></li>)}</ul>
      <h2>v0.4.1</h2>
      <ul>{v041.map((g) => <li key={g}><Md text={g} /></li>)}</ul>
      <h2>v0.4.0</h2>
      <ul>{v040.map((g) => <li key={g}><Md text={g} /></li>)}</ul>
      <h3>Upgrading from 0.3</h3>
      <p>Built-in texts are now English by default. Nothing else in the API changes. See <Link to="/docs/localization">Localization</Link>.</p>
      <CodeBlock code={migration040} title="migration.tsx" />
      <h2>v0.3.0</h2>
      <ul>{v030.map((g) => <li key={g}><Md text={g} /></li>)}</ul>
      <h3>Upgrading from 0.2</h3>
      <p>Two imports change; the rest of the API is the same. If you styled Command with <code>[cmdk-*]</code> selectors, use <code>data-slot</code> instead (for example <code>[data-slot=command-group-heading]</code>).</p>
      <CodeBlock code={migration} title="migration.tsx" />
      <h2>v0.2.0</h2>
      <ul>{v020.map((g) => <li key={g}><Md text={g} /></li>)}</ul>
      <p>No changes to the component API: upgrading from 0.1.0 needs no code changes.</p>
      <h2>v0.1.0 · General fixes</h2>
      <p>What changed from the base project (wicode-design), with fixes proven in production in hidroaliado-panel.</p>
      <ul>{general.map((g) => <li key={g}>{g}</li>)}</ul>
      <h2>v0.1.0 · By component</h2>
      {withFixes.map((d) => (
        <div key={d.slug}>
          <h3><Link to={`/components/${d.slug}`}>{d.name}</Link></h3>
          <ul>{d.fixes!.map((f) => <li key={f}>{f.replace(/`/g, "")}</li>)}</ul>
        </div>
      ))}
    </DocPage>
  )
}
