import { CodeBlock } from "../components/code-block"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"
import { installCommand, site } from "../lib/site"

const pkg = site.packageName

export function InstallationPage() {
  return (
    <DocPage>
      <PageHeader eyebrow="Empezar" title="Instalación" description="Agrega RGF DS a cualquier app de React 19 (Vite, Next.js, Remix…)." />

      <h2>1. Instala el paquete</h2>
      <CodeBlock language="bash" code={installCommand} />

      <h2>2. Agrega los estilos</h2>
      <h3>Si tu app usa Tailwind CSS v4 (recomendado)</h3>
      <p>En tu CSS principal, después de Tailwind. Así tus clases y las de la librería comparten los mismos tokens:</p>
      <CodeBlock
        language="css"
        code={`@import "tailwindcss";
@import "${pkg}/fonts.css"; /* opcional: Inter auto-hospedada */
@import "${pkg}/theme.css";`}
      />
      <h3>Si tu app no usa Tailwind</h3>
      <p>Importa el CSS ya compilado una sola vez, en el punto de entrada:</p>
      <CodeBlock code={`import "${pkg}/styles.css"\nimport "${pkg}/fonts.css" // opcional`} />

      <h2>3. Envuelve tu app con los providers</h2>
      <CodeBlock
        code={`import { ThemeProvider, Toaster, TooltipProvider } from "${pkg}"

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="light">
      <TooltipProvider>
        {children}
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  )
}`}
      />

      <h2>4. Usa los componentes</h2>
      <CodeBlock
        code={`import { Button, Card, CardContent, CardHeader, CardTitle, toast } from "${pkg}"

export function Ejemplo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hola 👋</CardTitle>
      </CardHeader>
      <CardContent>
        <Button onClick={() => toast.success("¡Funciona!")}>Probar</Button>
      </CardContent>
    </Card>
  )
}`}
      />

      <h2>Notas</h2>
      <ul>
        <li>Construido sobre <a href="https://base-ui.com" target="_blank" rel="noreferrer">Base UI</a>: para componer usa la prop <code>render</code>, no <code>asChild</code>.</li>
        <li>Compatible con Next.js App Router: todos los módulos llevan <code>"use client"</code> y los providers no truenan en el servidor.</li>
        <li>Los componentes traen sus propios íconos: no necesitas instalar ninguna librería de íconos. En tus pantallas puedes usar la que quieras (los ejemplos usan <code>lucide-react</code>).</li>
        <li>Los avisos se disparan con <code>toast()</code>, que también se importa de <code>rgf-ds</code>.</li>
      </ul>
    </DocPage>
  )
}
