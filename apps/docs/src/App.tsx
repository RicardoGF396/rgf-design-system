import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"

import { SiteLayout } from "./components/site-layout"
import { HomePage } from "./pages/home"
import { InstallationPage } from "./pages/installation"
import { ThemingPage } from "./pages/theming"
import { TokensPage } from "./pages/tokens"
import { ComponentPage } from "./pages/component"
import { ComponentsIndexPage } from "./pages/components-index"
import { ChangelogPage } from "./pages/changelog"
import { MethodOverviewPage, MethodProblemPage, MethodRequirementsPage, MethodSolutionPage } from "./pages/method"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<SiteLayout />}>
          <Route path="/docs" element={<Navigate to="/docs/instalacion" replace />} />
          <Route path="/docs/instalacion" element={<InstallationPage />} />
          <Route path="/docs/temas" element={<ThemingPage />} />
          <Route path="/docs/tokens" element={<TokensPage />} />
          <Route path="/docs/novedades" element={<ChangelogPage />} />
          <Route path="/method" element={<MethodOverviewPage />} />
          <Route path="/method/problem" element={<MethodProblemPage />} />
          <Route path="/method/solution" element={<MethodSolutionPage />} />
          <Route path="/method/requirements" element={<MethodRequirementsPage />} />
          <Route path="/componentes" element={<ComponentsIndexPage />} />
          <Route path="/componentes/:slug" element={<ComponentPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
