import { CodeBlock } from "../components/code-block"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"
import { installCommand, site } from "../lib/site"

const pkg = site.packageName

export function InstallationPage() {
  return (
    <DocPage>
      <PageHeader eyebrow="Get started" title="Installation" description="Add RGF DS to any React 19 app (Vite, Next.js, Remix…)." />

      <h2>1. Install the package</h2>
      <CodeBlock language="bash" code={installCommand} />

      <h2>2. Add the styles</h2>
      <h3>If your app uses Tailwind CSS v4 (recommended)</h3>
      <p>In your main CSS file, after Tailwind, so your classes and the library's share the same tokens:</p>
      <CodeBlock
        language="css"
        code={`@import "tailwindcss";
@import "${pkg}/fonts.css"; /* optional: self-hosted Inter */
@import "${pkg}/theme.css";`}
      />
      <h3>If your app does not use Tailwind</h3>
      <p>Import the precompiled CSS once, in your entry point:</p>
      <CodeBlock code={`import "${pkg}/styles.css"\nimport "${pkg}/fonts.css" // optional`} />

      <h2>3. Wrap your app with the providers</h2>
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

      <h2>4. Use the components</h2>
      <CodeBlock
        code={`import { Button, Card, CardContent, CardHeader, CardTitle, toast } from "${pkg}"

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello 👋</CardTitle>
      </CardHeader>
      <CardContent>
        <Button onClick={() => toast.success("It works!")}>Try it</Button>
      </CardContent>
    </Card>
  )
}`}
      />

      <h2>Notes</h2>
      <ul>
        <li>Built on <a href="https://base-ui.com" target="_blank" rel="noreferrer">Base UI</a>: compose with the <code>render</code> prop, not <code>asChild</code>.</li>
        <li>Works with the Next.js App Router: every module ships with <code>"use client"</code> and the providers are safe to render on the server.</li>
        <li>Components ship their own icons, so you do not need an icon library. Use any one you like in your screens (the examples use <code>lucide-react</code>).</li>
        <li>Toasts are triggered with <code>toast()</code>, also imported from <code>rgf-ds</code>.</li>
      </ul>
    </DocPage>
  )
}
