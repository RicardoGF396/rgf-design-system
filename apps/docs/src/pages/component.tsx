import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight, BookOpen, Wrench } from "lucide-react"
import { Badge, Button } from "rgf-ds"

import { CodeBlock } from "../components/code-block"
import { ComponentPreview } from "../components/component-preview"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"
import { docs, docsBySlug, getExamples, storyPath } from "../lib/registry"
import { site } from "../lib/site"

function Md({ text }: { text: string }) {
  // `código` → <code>
  const parts = text.split(/(`[^`]+`)/g)
  return <>{parts.map((p, i) => (p.startsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : p))}</>
}

export function ComponentPage() {
  const { slug = "" } = useParams()
  const entry = docsBySlug[slug]
  if (!entry) return <Navigate to="/componentes" replace />
  const examples = getExamples(entry)
  const index = docs.indexOf(entry)
  const prev = docs[index - 1]
  const next = docs[index + 1]
  const importCode = `import {\n${entry.exports.slice(0, 8).map((e) => `  ${e},`).join("\n")}\n} from "${entry.importPath ?? site.packageName}"`
  const storybookUrl = `${site.storybook}${storyPath(entry)}`

  return (
    <DocPage
      key={slug}
      aside={
        <a
          href={storybookUrl}
          className="flex items-center gap-2 text-[0.8rem] text-muted-foreground transition-colors hover:text-foreground"
        >
          <BookOpen className="size-3.5" />
          Abrir en Storybook
        </a>
      }
    >
      <PageHeader eyebrow={entry.category} title={entry.name} description={entry.description}>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" nativeButton={false} render={<a href={storybookUrl} />}>
            <BookOpen data-icon="inline-start" />
            Storybook
          </Button>
          <Badge variant="secondary" className="font-mono font-normal">
            {entry.exports[0]}
          </Badge>
          {entry.fixes && (
            <Badge variant="outline" className="gap-1 font-normal text-muted-foreground">
              <Wrench className="size-3" />
              {entry.fixes.length} {entry.fixes.length === 1 ? "corrección" : "correcciones"}
            </Badge>
          )}
        </div>
      </PageHeader>

      {examples.map((ex, i) => (
        <section key={ex.id}>
          <h2 id={ex.id} className={i === 0 ? "!mt-0" : undefined}>
            {examples.length > 1 || i > 0 ? ex.title : "Ejemplo"}
          </h2>
          <ComponentPreview component={ex.component} code={ex.code} align={entry.alignStart ? "start" : "center"} />
        </section>
      ))}

      <h2 id="importar">Importar</h2>
      <CodeBlock code={importCode} title={`${entry.slug}.tsx`} />

      {entry.guidance && (
        <>
          <h2 id="uso">Uso</h2>
          <ul>
            {entry.guidance.map((g) => (
              <li key={g}>
                <Md text={g} />
              </li>
            ))}
          </ul>
        </>
      )}

      {entry.fixes && (
        <>
          <h2 id="correcciones">Correcciones</h2>
          <div className="rounded-xl border bg-site-subtle p-5">
            <p className="flex items-center gap-2 text-sm font-medium">
              <Wrench className="size-4 text-muted-foreground" />
              Mejoras respecto al proyecto base
              <Badge variant="outline" className="ml-auto font-mono font-normal">
                v0.1.0
              </Badge>
            </p>
            <ul className="mb-0">
              {entry.fixes.map((f) => (
                <li key={f}>
                  <Md text={f} />
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      <nav className="mt-16 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            to={`/componentes/${prev.slug}`}
            className="group rounded-xl border p-4 transition-colors hover:border-foreground/25 hover:bg-site-subtle"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
              Anterior
            </span>
            <span className="mt-1 block font-medium">{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/componentes/${next.slug}`}
            className="group rounded-xl border p-4 text-right transition-colors hover:border-foreground/25 hover:bg-site-subtle"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              Siguiente
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1 block font-medium">{next.name}</span>
          </Link>
        )}
      </nav>
    </DocPage>
  )
}
