import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { AccentProvider, NavColorProvider, ThemeProvider, Toaster, TooltipProvider } from "rgf-ds"

import "./index.css"
import { App } from "./App"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="light">
      <AccentProvider>
        <NavColorProvider>
          <TooltipProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </NavColorProvider>
      </AccentProvider>
    </ThemeProvider>
  </StrictMode>
)
