import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

import { PageHeader } from "../components/page-header"
import { categories, docs } from "../lib/registry"


export function ComponentsIndexPage() {
  return (
    <div className="max-w-6xl">
      <PageHeader
        eyebrow="Catálogo"
        title="Componentes"
        description={`${docs.length} componentes y patrones accesibles, con modo oscuro y listos para producción.`}
      />
      <div className="space-y-14">
        {categories.map((cat) => {
          const items = docs.filter((d) => d.category === cat)
          return (
            <section key={cat}>
              <div className="mb-4 flex items-baseline gap-3">
                <h2 className="font-heading text-lg font-semibold tracking-tight">{cat}</h2>
                <span className="font-mono text-xs text-muted-foreground">{items.length}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((d) => (
                    <Link
                      key={d.slug}
                      to={`/componentes/${d.slug}`}
                      className="group flex flex-col rounded-xl border bg-site transition-colors hover:border-foreground/25 hover:bg-site-subtle"
                    >
                      <div className="flex flex-1 flex-col p-4">
                        <p className="flex items-center justify-between font-medium">
                          {d.name}
                          <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                        </p>
                        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
                      </div>
                    </Link>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
