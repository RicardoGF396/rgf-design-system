import { useEffect, useState } from "react"
import { NavLink, Outlet, useLocation } from "react-router-dom"
import { Sheet, SheetContent, SheetHeader, SheetTitle, cn } from "rgf-ds"

import { categories, docs } from "../lib/docs-data"
import { methodNav } from "../lib/method"
import { site } from "../lib/site"
import { guides } from "../lib/nav"
import { Logo, SiteHeader } from "./site-header"

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "-ml-px flex items-center border-l py-1 pl-3.5 text-[0.85rem] text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground",
    isActive && "border-foreground font-medium text-foreground"
  )

function SideNav() {
  return (
    <nav className="space-y-7 pb-12">
      {site.showMethod && (
      <div>
        <p className="eyebrow mb-2.5">Method</p>
        <div className="border-l">
          {methodNav.map((m) => (
            <NavLink key={m.to} to={m.to} end className={linkClass}>
              {m.label}
            </NavLink>
          ))}
        </div>
      </div>
      )}
      <div>
        <p className="eyebrow mb-2.5">Get started</p>
        <div className="border-l">
          {guides.map((g) => (
            <NavLink key={g.to} to={g.to} className={linkClass}>
              {g.label}
            </NavLink>
          ))}
        </div>
      </div>
      {categories.map((cat) => {
        const items = docs.filter((d) => d.category === cat)
        return (
          <div key={cat}>
            <p className="eyebrow mb-2.5 flex items-center justify-between">
              {cat}
              <span className="tabular-nums opacity-60">{items.length}</span>
            </p>
            <div className="border-l">
              {items.map((d) => (
                <NavLink key={d.slug} to={`/components/${d.slug}`} className={linkClass}>
                  {d.name}
                </NavLink>
              ))}
            </div>
          </div>
        )
      })}
    </nav>
  )
}

export function SiteLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <div className="min-h-svh">
      <SiteHeader onMenu={() => setOpen(true)} />
      <div className="mx-auto flex max-w-[90rem] px-4 md:px-6">
        <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r pt-8 pr-6 [scrollbar-width:thin] md:block">
          <SideNav />
        </aside>
        <main className="min-w-0 flex-1 pt-10 pb-24 md:pl-10 lg:pl-14">
          <Outlet />
        </main>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-76 gap-0 overflow-y-auto bg-site">
          <SheetHeader className="border-b">
            <SheetTitle render={<div />}>
              <Logo />
            </SheetTitle>
          </SheetHeader>
          <div className="px-5 pt-6">
            <SideNav />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
