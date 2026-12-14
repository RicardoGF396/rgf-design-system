import type { ReactNode } from "react"

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="mb-10 border-b pb-8">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="font-heading text-3xl font-semibold tracking-[-0.025em] text-balance md:text-[2.5rem] md:leading-[1.1]">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed text-pretty text-muted-foreground">{description}</p>
      )}
      {children && <div className="mt-5">{children}</div>}
    </header>
  )
}
