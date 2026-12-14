import { Link, NavLink } from "react-router-dom"
import { Menu } from "lucide-react"
import { Badge, Button, Separator, cn } from "rgf-ds"

import { site } from "../lib/site"
import { GithubIcon, LogoMark, NpmIcon } from "./icons"
import { SearchCommand } from "./search-command"
import { ThemeToggle } from "./theme-toggle"

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 outline-none">
      <LogoMark className="size-6" />
      <span className="font-heading text-[0.95rem] font-semibold tracking-tight whitespace-nowrap">{site.name}</span>
    </Link>
  )
}

const nav = [
  { to: "/method", label: "Method", match: "/method" },
  { to: "/docs/instalacion", label: "Documentación", match: "/docs" },
  { to: "/componentes", label: "Componentes", match: "/componentes" },
]

const navLink =
  "relative rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"

export function SiteHeader({ onMenu, wide = true }: { onMenu?: () => void; wide?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-site/85 backdrop-blur-md supports-[backdrop-filter]:bg-site/70">
      <div className={cn("mx-auto flex h-14 items-center gap-3 px-4 md:px-6", wide ? "max-w-[90rem]" : "max-w-6xl")}>
        {onMenu && (
          <Button variant="ghost" size="icon-sm" className="-ml-1 md:hidden" aria-label="Abrir menú" onClick={onMenu}>
            <Menu />
          </Button>
        )}
        <Logo />
        <Badge variant="outline" className="hidden font-mono text-[0.7rem] font-normal text-muted-foreground lg:inline-flex">
          v{site.version}
        </Badge>
        <nav className="ml-3 hidden items-center gap-0.5 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={() =>
                cn(navLink, location.pathname.startsWith(item.match) && "font-medium text-foreground")
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a href={site.storybook} className={navLink}>
            Storybook
          </a>
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <SearchCommand className="w-8 justify-center px-0 md:w-56 md:justify-start md:pr-1.5 md:pl-2.5 lg:w-64" />
          <Separator orientation="vertical" className="mx-1 hidden h-5 md:block" />
          <Button variant="ghost" size="icon-sm" aria-label="Paquete en npm" nativeButton={false} render={<a href={site.npm} target="_blank" rel="noreferrer" />} className="hidden sm:inline-flex">
            <NpmIcon className="size-[1.1rem]" />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Repositorio en GitHub" nativeButton={false} render={<a href={site.github} target="_blank" rel="noreferrer" />}>
            <GithubIcon className="size-4" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
