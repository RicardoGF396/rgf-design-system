# rgf-ds

A React design system: accessible components on **Base UI**, design tokens and
production-ready patterns, with **Tailwind CSS v4**.

**Docs and examples:** [rgf-design-system.vercel.app](https://rgf-design-system.vercel.app)

- 45+ components and patterns (DataTable, DatePicker, StatusPill…)
- Light / dark mode, configurable accents and navigation color
- Typed with TypeScript, tree-shakeable ESM, ready for Next.js (`"use client"`)
- Comes with a method to go from a real problem to a shipped module: [rgf-method](https://rgf-design-system.vercel.app/method)

## Installation

```bash
npm install rgf-ds
```

Requires **React 19**.

### With Tailwind CSS v4 (recommended)

In your main CSS file:

```css
@import "tailwindcss";
@import "rgf-ds/fonts.css"; /* optional: self-hosted Inter */
@import "rgf-ds/theme.css";
```

### Without Tailwind

```ts
import "rgf-ds/styles.css"
import "rgf-ds/fonts.css" // optional
```

## Usage

```tsx
import { Button, ThemeProvider, Toaster, TooltipProvider, toast } from "rgf-ds"

export function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <TooltipProvider>
        <Button onClick={() => toast.success("Saved!")}>Save</Button>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  )
}
```

Components compose with Base UI's `render` prop (not `asChild`):

```tsx
<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>
```

## Charts

`Chart` lives in its own entry point and uses [recharts](https://recharts.org), which you install only if you need it:

```bash
npm install recharts
```

```tsx
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "rgf-ds/chart"
```

## Your brand

Override the tokens after importing the theme:

```css
:root {
  --primary: #033158;
  --primary-foreground: #fff;
  --radius: 0.5rem;
}
```

## License

MIT
