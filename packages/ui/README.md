# rgf-ds

Design system de React: componentes accesibles (shadcn/ui sobre **Base UI**),
tokens de diseño y patrones listos para producción, con **Tailwind CSS v4**.

**Documentación y ejemplos:** [rgf-design-system.vercel.app](https://rgf-design-system.vercel.app)

- 45+ componentes y patrones (DataTable, DatePicker, StatusPill…)
- Modo claro / oscuro, acentos y color de navegación configurables
- Tipado con TypeScript, ESM con tree-shaking, listo para Next.js (`"use client"`)

## Instalación

```bash
npm install rgf-ds
```

Requiere **React 19**.

### Con Tailwind CSS v4 (recomendado)

En tu CSS principal:

```css
@import "tailwindcss";
@import "rgf-ds/fonts.css"; /* opcional: Inter auto-hospedada */
@import "rgf-ds/theme.css";
```

### Sin Tailwind

```ts
import "rgf-ds/styles.css"
import "rgf-ds/fonts.css" // opcional
```

## Uso

```tsx
import { Button, ThemeProvider, Toaster, TooltipProvider, toast } from "rgf-ds"

export function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <TooltipProvider>
        <Button onClick={() => toast.success("¡Listo!")}>Guardar</Button>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  )
}
```

Los componentes usan la prop `render` de Base UI para componer (no `asChild`):

```tsx
<DialogTrigger render={<Button variant="outline" />}>Abrir</DialogTrigger>
```

## Gráficas

`Chart` vive en una ruta aparte y usa [recharts](https://recharts.org), que se instala solo si lo necesitas:

```bash
npm install recharts
```

```tsx
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "rgf-ds/chart"
```

## Personalizar la marca

Sobrescribe los tokens después de importar el tema:

```css
:root {
  --primary: #033158;
  --primary-foreground: #fff;
  --radius: 0.5rem;
}
```

## Licencia

MIT
