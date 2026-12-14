import { useEffect, useRef, useState, type ReactNode } from "react"
import { useLocation } from "react-router-dom"
import { cn } from "rgf-ds"

import { Toc, type TocItem } from "./toc"

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

// Página de documentación: contenido + índice "En esta página" generado a
// partir de los <h2> del artículo.
export function DocPage({ children, className, aside }: { children: ReactNode; className?: string; aside?: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const [items, setItems] = useState<TocItem[]>([])

  useEffect(() => {
    const headings = Array.from(ref.current?.querySelectorAll("h2") ?? [])
    setItems(
      headings.map((h) => {
        if (!h.id) h.id = slugify(h.textContent ?? "")
        return { id: h.id, label: h.textContent ?? "" }
      })
    )
  }, [pathname])

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_12rem] xl:gap-12">
      <article ref={ref} className={cn("prose-docs min-w-0 max-w-3xl", className)}>
        {children}
      </article>
      <aside className="hidden xl:block">
        <div className="sticky top-24 space-y-8">
          <Toc items={items} />
          {aside}
        </div>
      </aside>
    </div>
  )
}
