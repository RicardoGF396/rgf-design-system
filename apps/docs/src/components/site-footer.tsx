import { Link } from "react-router-dom"

import { site } from "../lib/site"
import { Logo } from "./site-header"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-6">
        <div className="space-y-2">
          <Logo />
          <p className="text-muted-foreground">React design system · MIT license</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
          <Link to="/docs/installation" className="hover:text-foreground">Docs</Link>
          <Link to="/components" className="hover:text-foreground">Components</Link>
          <a href={site.storybook} className="hover:text-foreground">Storybook</a>
          <a href={site.npm} className="hover:text-foreground">npm</a>
          <a href={site.github} className="hover:text-foreground">GitHub</a>
        </nav>
      </div>
    </footer>
  )
}
