import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom"

import { SiteLayout } from "./components/site-layout"
import { HomePage } from "./pages/home"
import { InstallationPage } from "./pages/installation"
import { ThemingPage } from "./pages/theming"
import { TokensPage } from "./pages/tokens"
import { LocalizationPage } from "./pages/localization"
import { ComponentPage } from "./pages/component"
import { ComponentsIndexPage } from "./pages/components-index"
import { ChangelogPage } from "./pages/changelog"
import { site } from "./lib/site"
import { MethodOverviewPage, MethodProblemPage, MethodRequirementsPage, MethodSolutionPage } from "./pages/method"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Old Spanish URLs (before the site moved to English) keep working.
function LegacyComponentRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/components/${slug}`} replace />
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<SiteLayout />}>
          <Route path="/docs" element={<Navigate to="/docs/installation" replace />} />
          <Route path="/docs/installation" element={<InstallationPage />} />
          <Route path="/docs/theming" element={<ThemingPage />} />
          <Route path="/docs/localization" element={<LocalizationPage />} />
          <Route path="/docs/tokens" element={<TokensPage />} />
          <Route path="/docs/changelog" element={<ChangelogPage />} />
          {site.showMethod ? (
            <>
              <Route path="/method" element={<MethodOverviewPage />} />
              <Route path="/method/problem" element={<MethodProblemPage />} />
              <Route path="/method/solution" element={<MethodSolutionPage />} />
              <Route path="/method/requirements" element={<MethodRequirementsPage />} />
            </>
          ) : (
            <Route path="/method/*" element={<Navigate to="/" replace />} />
          )}
          <Route path="/components" element={<ComponentsIndexPage />} />
          <Route path="/components/:slug" element={<ComponentPage />} />
        </Route>
        <Route path="/docs/instalacion" element={<Navigate to="/docs/installation" replace />} />
        <Route path="/docs/temas" element={<Navigate to="/docs/theming" replace />} />
        <Route path="/docs/novedades" element={<Navigate to="/docs/changelog" replace />} />
        <Route path="/componentes" element={<Navigate to="/components" replace />} />
        <Route path="/componentes/:slug" element={<LegacyComponentRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
