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

const v030 = [
  "Toasts propios: `<Toaster />` y `toast()` ya no dependen de sonner. Se apilan, se despliegan al pasar el mouse (o con alt+T), pausan el tiempo, se descartan deslizando y soportan `toast.promise`.",
  "Command propio (sin cmdk): filtra y ordena por relevancia, navega con flechas, Inicio/Fin y Enter, con roles ARIA de combobox y listbox.",
  "Chart se mueve a `rgf-ds/chart` y recharts pasa a ser opcional: solo se instala si usas gráficas.",
  "El paquete queda con 4 dependencias: Base UI, react-day-picker, input-otp e Inter.",
]

const migration = `// Antes (0.2)
import { toast } from "sonner"
import { ChartContainer } from "rgf-ds"

// Ahora (0.3)
import { toast } from "rgf-ds"
import { ChartContainer } from "rgf-ds/chart" // y: npm install recharts`

const v020 = [
  "Menos dependencias: `cn`, `class-variance-authority`, `lucide-react`, `tw-animate-css` y `date-fns` ya no se instalan con el paquete; ahora son código propio de RGF DS.",
  "Nuevo `cn` propio: une clases y resuelve conflictos de Tailwind CSS v4 (la última gana); nunca elimina clases que no reconoce.",
  "Nuevo `variants()` (y el tipo `VariantProps`) exportado: crea tus propios componentes con variantes sin instalar nada más.",
  "Íconos propios en todos los componentes: ya no necesitas una librería de íconos.",
  "Animaciones de entrada y salida propias, que respetan \"reducir movimiento\" del sistema.",
  "Spinner: etiqueta accesible en español (\"Cargando\").",
]

const general = [
  "Toaster sigue el tema del ThemeProvider (antes siempre claro).",
  "Card vuelve a usar el token --card: el modo oscuro ya no muestra tarjetas blancas.",
  "Providers seguros para SSR (Next.js) y para navegadores con localStorage bloqueado.",
  "Todos los módulos llevan \"use client\" para Next.js App Router.",
  "Tablas: en móvil la columna fija ya no tapa el resto al hacer scroll horizontal.",
  "Variables --app-top / --app-bottom para layouts tipo app en móvil.",
]

export function ChangelogPage() {
  const withFixes = docs.filter((d) => d.fixes)
  return (
    <DocPage>
      <PageHeader eyebrow={`v${site.version}`} title="Novedades" description="Qué cambió en cada versión de RGF DS." />
      <h2>v0.3.0</h2>
      <ul>{v030.map((g) => <li key={g}><Md text={g} /></li>)}</ul>
      <h3>Cómo actualizar desde 0.2</h3>
      <p>Dos imports cambian; el resto de la API es igual. Si personalizabas el Command con selectores <code>[cmdk-*]</code>, usa <code>data-slot</code> (por ejemplo <code>[data-slot=command-group-heading]</code>).</p>
      <CodeBlock code={migration} title="migración.tsx" />
      <h2>v0.2.0</h2>
      <ul>{v020.map((g) => <li key={g}><Md text={g} /></li>)}</ul>
      <p>Sin cambios en la API de los componentes: actualizar desde 0.1.0 no requiere tocar tu código.</p>
      <h2>v0.1.0 · Correcciones generales</h2>
      <p>Lo que cambió respecto al proyecto base (wicode-design), con los fixes probados en producción en hidroaliado-panel.</p>
      <ul>{general.map((g) => <li key={g}>{g}</li>)}</ul>
      <h2>v0.1.0 · Por componente</h2>
      {withFixes.map((d) => (
        <div key={d.slug}>
          <h3><Link to={`/componentes/${d.slug}`}>{d.name}</Link></h3>
          <ul>{d.fixes!.map((f) => <li key={f}>{f.replace(/`/g, "")}</li>)}</ul>
        </div>
      ))}
    </DocPage>
  )
}
