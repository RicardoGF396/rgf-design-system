import { Check } from "lucide-react"
import { ACCENTS, Button, NAV_COLORS, cn, useAccent, useNavColor, useTheme } from "rgf-ds"

import { CodeBlock } from "../components/code-block"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"
import { site } from "../lib/site"

function Swatches<T extends string>({ options, value, onChange }: { options: readonly { value: T; label: string; swatch: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="not-prose flex flex-wrap gap-3">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground"
        >
          <span
            style={{ background: o.swatch }}
            className={cn("flex size-9 items-center justify-center rounded-full ring-offset-2 ring-offset-background", value === o.value ? "ring-2 ring-ring" : "ring-1 ring-border")}
          >
            {value === o.value && <Check className="size-4 text-white" />}
          </span>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function ThemingPage() {
  const { theme, setTheme } = useTheme()
  const { accent, setAccent } = useAccent()
  const { navColor, setNavColor } = useNavColor()
  const pkg = site.packageName

  return (
    <DocPage>
      <PageHeader eyebrow="Get started" title="Theming and providers" description="Light/dark mode, accent color and navigation color, saved in the browser." />

      <h2>Theme</h2>
      <div className="flex gap-2">
        {(["light", "dark", "system"] as const).map((t) => (
          <Button key={t} variant={theme === t ? "default" : "outline"} size="sm" onClick={() => setTheme(t)}>
            {{ light: "Light", dark: "Dark", system: "System" }[t]}
          </Button>
        ))}
      </div>

      <h2>Accent</h2>
      <p>Changes <code>--primary</code> and <code>--ring</code>. Try it: the whole site changes.</p>
      <Swatches options={ACCENTS} value={accent} onChange={setAccent} />

      <h2>Navigation color</h2>
      <p>The <code>Sidebar</code> color; each customer can have their own.</p>
      <Swatches options={NAV_COLORS} value={navColor} onChange={setNavColor} />

      <h2>Setup</h2>
      <CodeBlock
        code={`import { AccentProvider, NavColorProvider, ThemeProvider, useTheme } from "${pkg}"

<ThemeProvider defaultTheme="system" storageKey="theme">
  <AccentProvider defaultAccent="azul">
    <NavColorProvider defaultNavColor="pizarra">
      <App />
    </NavColorProvider>
  </AccentProvider>
</ThemeProvider>

// In any component
const { theme, setTheme } = useTheme()`}
      />

      <h2>Your own brand</h2>
      <p>Override the tokens after importing the theme. No need to touch the components:</p>
      <CodeBlock
        language="css"
        code={`@import "tailwindcss";
@import "${pkg}/theme.css";

:root {
  --primary: #033158;
  --primary-foreground: #ffffff;
  --radius: 0.5rem;
  --wds-root-font-size: 100%; /* the system uses 90% by default */
}
.dark {
  --primary: #4f91cf;
}`}
      />

      <h2>Text size</h2>
      <p><code>FontSizeProvider</code> scales the whole interface (100%, 115%, 130%) for people who need it larger.</p>
    </DocPage>
  )
}
