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
      <PageHeader eyebrow="Empezar" title="Temas y providers" description="Modo claro/oscuro, color de acento y color de navegación, guardados en el navegador." />

      <h2>Tema</h2>
      <div className="flex gap-2">
        {(["light", "dark", "system"] as const).map((t) => (
          <Button key={t} variant={theme === t ? "default" : "outline"} size="sm" onClick={() => setTheme(t)}>
            {{ light: "Claro", dark: "Oscuro", system: "Sistema" }[t]}
          </Button>
        ))}
      </div>

      <h2>Acento</h2>
      <p>Cambia <code>--primary</code> y <code>--ring</code>. Pruébalo: todo el sitio cambia.</p>
      <Swatches options={ACCENTS} value={accent} onChange={setAccent} />

      <h2>Color de navegación</h2>
      <p>Color del <code>Sidebar</code>; cada cliente puede tener el suyo.</p>
      <Swatches options={NAV_COLORS} value={navColor} onChange={setNavColor} />

      <h2>Configuración</h2>
      <CodeBlock
        code={`import { AccentProvider, NavColorProvider, ThemeProvider, useTheme } from "${pkg}"

<ThemeProvider defaultTheme="system" storageKey="theme">
  <AccentProvider defaultAccent="azul">
    <NavColorProvider defaultNavColor="pizarra">
      <App />
    </NavColorProvider>
  </AccentProvider>
</ThemeProvider>

// En cualquier componente
const { theme, setTheme } = useTheme()`}
      />

      <h2>Tu propia marca</h2>
      <p>Sobrescribe los tokens después de importar el tema. No hace falta tocar los componentes:</p>
      <CodeBlock
        language="css"
        code={`@import "tailwindcss";
@import "${pkg}/theme.css";

:root {
  --primary: #033158;
  --primary-foreground: #ffffff;
  --radius: 0.5rem;
  --wds-root-font-size: 100%; /* el sistema usa 90% por defecto */
}
.dark {
  --primary: #4f91cf;
}`}
      />

      <h2>Tamaño de texto</h2>
      <p><code>FontSizeProvider</code> escala toda la interfaz (100%, 115%, 130%) para quien necesite verla más grande.</p>
    </DocPage>
  )
}
