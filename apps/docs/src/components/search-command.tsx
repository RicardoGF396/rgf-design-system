import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowRight, Component, Search, Workflow } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Kbd,
  KbdGroup,
  cn,
} from "rgf-ds"

import { categories, docs } from "../lib/docs-data"
import { methodSteps } from "../lib/method"
import { site } from "../lib/site"
import { guides } from "../lib/nav"

// Global search (⌘K): guides and components. Uses the system's own
// CommandDialog.
export function SearchCommand({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isTyping(e))) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const go = (to: string) => {
    setOpen(false)
    navigate(to)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search"
        className={cn(
          "group flex h-8 items-center gap-2 rounded-lg border bg-site-subtle pr-1.5 pl-2.5 text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground",
          className
        )}
      >
        <Search className="size-3.5" />
        {/* On mobile only the icon shows. */}
        <span className="hidden flex-1 text-left md:block">Buscar…</span>
        <KbdGroup className="hidden md:inline-flex">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search the docs" className="sm:max-w-lg" commandProps={{ filter }}>
        <CommandInput placeholder="Search a component or guide…" />
        <CommandList className="max-h-96">
          <CommandEmpty>Sin resultados.</CommandEmpty>
          {site.showMethod && (
          <CommandGroup heading="Method">
            <CommandItem value="The RGF method" keywords={["method", "process", "overview"]} onSelect={() => go("/method")}>
              <Workflow />
              The RGF method
              <ArrowRight className="ml-auto opacity-0 group-data-selected/command-item:opacity-60" />
            </CommandItem>
            {methodSteps
              .filter((s) => s.to)
              .map((s) => (
                <CommandItem key={s.n} value={`${s.n}. ${s.title}`} keywords={[s.output, s.description]} onSelect={() => go(s.to!)}>
                  <s.icon />
                  {s.n}. {s.title}
                  <ArrowRight className="ml-auto opacity-0 group-data-selected/command-item:opacity-60" />
                </CommandItem>
              ))}
          </CommandGroup>
          )}
          <CommandGroup heading="Guides">
            {guides.map((g) => (
              <CommandItem key={g.to} value={g.label} keywords={[g.description]} onSelect={() => go(g.to)}>
                <g.icon />
                {g.label}
                <ArrowRight className="ml-auto opacity-0 group-data-selected/command-item:opacity-60" />
              </CommandItem>
            ))}
          </CommandGroup>
          {categories.map((cat) => (
            <CommandGroup key={cat} heading={cat}>
              {docs
                .filter((d) => d.category === cat)
                .map((d) => (
                  <CommandItem key={d.slug} value={d.name} keywords={[d.slug, d.description]} onSelect={() => go(`/components/${d.slug}`)}>
                    <Component />
                    {d.name}
                  </CommandItem>
                ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  )
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")

// Substring match: name first, then description.
function filter(value: string, search: string, keywords?: string[]) {
  const q = norm(search.trim())
  if (!q) return 1
  if (norm(value).includes(q)) return norm(value).startsWith(q) ? 1 : 0.8
  return keywords?.some((k) => norm(k).includes(q)) ? 0.4 : 0
}

function isTyping(e: KeyboardEvent) {
  const el = e.target as HTMLElement | null
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))
}
