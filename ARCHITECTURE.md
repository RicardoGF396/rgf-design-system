# Arquitectura de `rgf-ds`

Documento de referencia del monorepo: cómo está organizado, por qué, qué reglas
se cumplen y cómo migrar desde la estructura actual. Las convenciones de código
se heredan de `rgf-website` (oxlint + oxfmt, plugins locales,
fronteras de arquitectura verificadas por el linter) y se adaptan a lo que este
repo es: una **librería publicable** más un **sitio de documentación**.

- **Qué publicamos:** `rgf-ds` en npm — 45 componentes base (shadcn/ui sobre
  Base UI), 6 patrones compuestos, 4 providers de apariencia, tokens Tailwind v4.
- **Qué desplegamos:** el sitio de docs + Storybook en Vercel.
- **Qué NO es este repo:** una app. No hay rutas de producto, ni datos, ni
  backend. Si algo necesita un servidor, no vive aquí.

---

## 1. Diagnóstico del estado actual

Lo que hoy está bien y hay que conservar:

- Separación `packages/ui` (librería) / `apps/docs` (consumidor) con workspaces.
- El sitio consume la librería **desde su código fuente** vía alias (`rgf-ds` →
  `packages/ui/src/index.ts`), con los mismos imports que usaría una app real.
- `preserveModules` + banner `"use client"` en el build: tree-shaking real y
  compatibilidad con el App Router de Next.js.
- `sideEffects: ["**/*.css"]` declarado correctamente.
- Un solo origen de verdad para los ejemplos: `src/examples/*` se renderiza en
  vivo, se muestra como código y genera las historias de Storybook.
- `apps/docs/src/index.css` es un **superconjunto** del tema de la librería
  (importa `tailwindcss` + `rgf-ds/theme.css` + utilidades del sitio), así que
  sirve como único *entry point* de Tailwind para linter y formateador.

Lo que está roto o desordenado:

| # | Problema | Consecuencia |
|---|----------|--------------|
| 1 | **No hay repositorio git.** `git status` → *not a git repository*. | Sin historia, sin ramas, sin CI, sin rollback. Es lo primero a resolver. |
| 2 | `"lint": "eslint ."` pero **eslint no está instalado ni configurado**. | El script falla. En la práctica no hay linter. |
| 3 | `.prettierrc` existe pero **prettier tampoco está instalado**. | `npm run format` falla. Dos herramientas fantasma. |
| 4 | `packages/ui/src/lib/utils.ts` es una sola línea: `export { cn } from "cn"`. | Un archivo llamado `utils` que no aporta nada: o se importa `cn` directo, o el archivo se llama `cn.ts` y justifica existir. Aparte, `cn` está en `^0.5.0` (pre-1.0) dentro de un paquete que publicamos, y `rgf-website` resuelve lo mismo con `clsx` + `tailwind-merge`: hay que elegir uno de los dos a conciencia, no por inercia. |
| 5 | **Nada verifica la dirección de las dependencias** dentro de `packages/ui`. | `lib/` puede importar un componente, un componente puede importar un patrón, cualquier archivo puede importar el barrel y crear un ciclo. |
| 6 | `index.ts` son 45 `export *`. | Colisiones de nombres silenciosas, sin subpath exports, el contrato público no se lee en ningún sitio. |
| 7 | Archivos desproporcionados: `sidebar.tsx` **721 líneas**, `data-table-shell.tsx` **670**, `chart.tsx` 370. | Imposibles de revisar; cualquier cambio toca todo el archivo. |
| 8 | `src/stories/components/` (50 archivos **generados**) vive dentro de `src`. | Código generado mezclado con código fuente; se versiona y produce diffs de ruido. |
| 9 | `apps/docs/src/lib/docs-data.ts` es un registro a mano de 50 entradas. | Añadir un componente obliga a editar un archivo central y lejano. |
| 10 | Dependencias duplicadas con rangos distintos entre `ui` y `docs` (`recharts ^3.8.0` vs `^3.11.3`, `date-fns`, `lucide-react`, `sonner`, `typescript`). | El sitio puede documentar un comportamiento que la librería no tiene. |
| 11 | npm workspaces aquí, **pnpm en `rgf-website`**. | Dos flujos distintos; npm no detecta dependencias no declaradas (*phantom deps*), que es justo el error típico de un monorepo librería+docs. |
| 12 | Sin tests. `@storybook/addon-a11y` instalado pero nada lo ejecuta en CI. | Un design system sin red de seguridad en accesibilidad. |
| 13 | El changelog está **hardcodeado en `pages/changelog.tsx`** y en el campo `fixes` de `docs-data.ts`. | No hay `CHANGELOG.md`, ni versionado, ni relación entre versión publicada y lo documentado. |
| 14 | Sin `README.md`, `CONTRIBUTING.md`, `LICENSE` ni `AGENTS.md` en la raíz. | Nadie (humano o agente) sabe cómo trabajar aquí. |
| 15 | Opciones de `tsconfig` duplicadas entre `ui` y `docs`. | Divergen con el tiempo. |
| 16 | `rm -rf dist` dentro de un script de npm. | No funciona en Windows. |
| 17 | Sin `engines` ni `.node-version`. | Builds que dependen del Node que tenga cada máquina. |
| 18 | Nombres de CSS confusos: `shadcn-base.css`, `standalone.css`. | `shadcn-base` filtra el origen del fork; nadie adivina qué es `standalone` sin abrirlo. |

> **Nota sobre el estilo de código:** hoy el repo usa `semi: false` y
> `printWidth: 80`. La casa (`rgf-website`) usa oxfmt con sus valores por
> defecto: **punto y coma, comillas dobles, width 100**. Adoptar el estándar
> reformatea todos los archivos una vez. Hazlo en **un commit aislado** que no
> contenga ningún otro cambio.

---

## 2. Estructura objetivo

```
rgf-desing-system/
├── .changeset/                     versionado y CHANGELOG (Changesets)
├── .claude/launch.json             configuraciones de arranque para agentes
├── .github/workflows/ci.yml        fmt + lint + typecheck + build + a11y
├── .vscode/{settings,extensions}.json
├── apps/
│   └── docs/                       sitio público + Storybook (consumidor)
├── packages/
│   └── ui/                         la librería: lo único que se publica
├── tools/                          plugins de lint propios (no se publican)
│   ├── oxlint-plugin-component-order.mjs
│   └── oxlint-plugin-layer-boundaries.mjs
├── .node-version
├── .oxfmtrc.json
├── .oxlintrc.json
├── AGENTS.md                       reglas para agentes de código
├── ARCHITECTURE.md                 este documento
├── CHANGELOG.md                    generado por Changesets
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── package.json                    solo scripts y tooling; cero dependencias de producto
├── pnpm-workspace.yaml             workspaces + catalog de versiones
├── tsconfig.base.json              opciones compartidas; cada paquete lo extiende
└── vercel.json
```

### `packages/ui` — la librería

```
packages/ui/
├── scripts/build-css.mjs
├── src/
│   ├── styles/                    CSS. Ninguna capa de TS lo importa salvo el consumidor
│   │   ├── tokens.css             (antes shadcn-base.css) variables claro/oscuro
│   │   ├── theme.css              @theme de Tailwind v4 + @source + variantes
│   │   ├── fonts.css
│   │   └── bundle.css             (antes standalone.css) entrada del CSS compilado
│   ├── lib/                       lógica pura. Sin React, sin DOM
│   │   ├── cn.ts                  único punto donde se decide el motor de clases
│   │   ├── dates.ts
│   │   ├── storage.ts
│   │   └── table-storage.ts
│   ├── hooks/                     React sin JSX
│   │   ├── use-mobile.ts
│   │   └── use-persistent-state.ts
│   ├── providers/                 contexto de apariencia (theme, accent, font-size, nav-color)
│   ├── components/                45 primitivas. Una responsabilidad cada una
│   │   ├── button.tsx
│   │   ├── sidebar/               >250 líneas ⇒ carpeta
│   │   │   ├── context.ts
│   │   │   ├── sidebar.tsx
│   │   │   ├── sidebar-menu.tsx
│   │   │   ├── sidebar-rail.tsx
│   │   │   └── index.ts
│   │   └── ...
│   ├── patterns/                  composiciones con opinión (data-table-shell, ...)
│   └── index.ts                   el contrato público. Exports nombrados, nunca `export *`
├── package.json
├── tsconfig.json
├── tsconfig.build.json
└── vite.config.ts
```

### `apps/docs` — el sitio

```
apps/docs/
├── .generated/stories/            historias de Storybook. GENERADO, en .gitignore
├── .storybook/
├── scripts/
│   ├── generate-stories.ts
│   └── playgrounds.ts
├── public/
└── src/
    ├── pages/                     zona de rutas. NADIE importa de aquí
    ├── components/                la carcasa del sitio (header, layout, preview, code-block)
    ├── content/                   un componente documentado = una carpeta
    │   └── button/
    │       ├── meta.ts            descripción, guía de uso, orden de ejemplos
    │       ├── variants.tsx
    │       ├── sizes.tsx
    │       └── loading.tsx
    ├── lib/
    │   └── registry.ts            solo resuelve el glob de content/ → no guarda datos
    ├── styles/index.css           entry point de Tailwind (superconjunto del tema)
    ├── App.tsx
    └── main.tsx
```

El cambio importante aquí: **los metadatos viajan con los ejemplos**
(`content/<slug>/meta.ts`), no en un `docs-data.ts` central. Añadir un
componente pasa a ser *crear una carpeta*; el registro los descubre con
`import.meta.glob` y el orden de categorías queda como única lista central.

---

## 3. Fronteras de dependencias

Es la regla que más valor da y la única que se **verifica**, no se confía.

### Nivel monorepo

```
apps/docs  ──▶  rgf-ds (packages/ui)  ──▶  nada del repo
```

- `packages/ui` **nunca** importa de `apps/` ni de `tools/`.
- `apps/docs` consume la librería **solo** por su nombre de paquete: `rgf-ds`,
  `rgf-ds/theme.css`. Nunca `../../packages/ui/src/...` ni `rgf-ds/dist/...`.
  El alias de Vite es un detalle de build, no un permiso para rutas profundas.

### Capas dentro de `packages/ui`

```
styles  ◀── (solo el consumidor)
lib     ◀── hooks ◀── providers ◀── components ◀── patterns
```

| Capa | Puede importar | Prohibido |
|------|----------------|-----------|
| `lib/` | `lib/` | React (salvo tipos), DOM, cualquier capa superior |
| `hooks/` | `lib/`, `hooks/` | `components/`, `providers/`, `patterns/` |
| `providers/` | `lib/`, `hooks/` | `components/`, `patterns/` |
| `components/` | `lib/`, `hooks/`, `providers/`, otros `components/` | `patterns/` |
| `patterns/` | todo lo anterior y otros `patterns/` | — |
| cualquiera | — | **`src/index.ts`** (el barrel) |

Las dos reglas que hay que interiorizar:

**1. Nadie importa el barrel desde dentro.**

```ts
import { Button } from "../index";        // ❌ crea un ciclo
import { Button } from "./button";        // ✅
```

**2. Una primitiva no conoce los patrones.**

```ts
// dentro de components/table.tsx
import { StatusPill } from "../patterns/status-pill"; // ❌ la flecha va al revés
```

Si una primitiva necesita algo de un patrón, ese algo no era un patrón: bájalo
a `components/` o a `lib/`.

### Zonas dentro de `apps/docs`

| Zona | Contiene | Regla |
|------|----------|-------|
| `pages/` | composición de rutas | **Nada puede importar de `pages/`** |
| `components/` | carcasa del sitio | no importa de `pages/` ni de `content/` |
| `content/` | ejemplos + metadatos | importa `rgf-ds` y nada del sitio |
| `lib/` | resolución del registro | no importa de `pages/` ni de `components/` |

### Cómo se verifica

`tools/oxlint-plugin-layer-boundaries.mjs` es la adaptación del
`boundaries/feature-boundaries` de `rgf-website`. La idea clave se conserva:
**resuelve cada especificador a una ruta real antes de juzgarlo**, así que
`../patterns/status-pill` se detecta igual que `@/patterns/status-pill`, y los
escapes por ruta relativa no pasan.

```js
// tools/oxlint-plugin-layer-boundaries.mjs (forma del mapa de capas)
const LAYERS = {
  lib:        { rank: 0, react: false },
  hooks:      { rank: 1 },
  providers:  { rank: 2 },
  components: { rank: 3, sameLayer: true },  // componente → componente, permitido
  patterns:   { rank: 4, sameLayer: true },
};
// permitido:  from.rank >= to.rank  (y sameLayer cuando from === to)
// denegado:   to === "index"  ·  from.rank < to.rank
```

Mensajes de error que debe emitir (en el mismo tono que los del website: dicen
qué hacer, no solo qué está mal):

- `` `lib/` es lógica pura: no puede importar de `components/`. Mueve este archivo a la capa que lo necesita. ``
- `` Una primitiva no conoce los patrones. Baja lo compartido a `components/` o a `lib/`. ``
- `` No importes el barrel desde dentro del paquete: usa la ruta del módulo (`./button`). ``
- `` Llega a la librería por su nombre de paquete: `rgf-ds`, no por una ruta relativa a `packages/ui/src`. ``

El segundo plugin, `component-order/order`, se copia **tal cual** desde
`rgf-website/tools/`: fija el orden de sentencias dentro de componentes y hooks
(hooks → valores derivados → handlers → efectos → early returns → return).

---

## 4. Convenciones de código

### Herramientas

Se sustituye el par fantasma eslint/prettier por el del website: **oxlint**
(linter) y **oxfmt** (formateador, incluye ordenación de clases Tailwind e
imports). Una sola herramienta, en Rust, con las reglas ya pensadas.

```jsonc
// .oxlintrc.json  —  adaptado desde rgf-website
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",

  // Sin "nextjs": aquí no hay Next.js. El resto se mantiene.
  "plugins": [
    "eslint", "typescript", "unicorn", "oxc",
    "react", "import", "jsx-a11y", "promise"
  ],

  "jsPlugins": [
    "oxlint-tailwindcss",
    "./tools/oxlint-plugin-component-order.mjs",
    "./tools/oxlint-plugin-layer-boundaries.mjs"
  ],

  // El CSS del sitio importa el tema de la librería: es el superconjunto.
  "settings": { "tailwindcss": { "entryPoint": "apps/docs/src/styles/index.css" } },

  "options": { "typeAware": true },

  "categories": {
    "correctness": "error",
    "suspicious": "error",
    "perf": "error",
    "pedantic": "warn",
    "style": "off",
    "restriction": "off",
    "nursery": "off"
  },

  "env": { "browser": true, "es2024": true, "node": true },

  "rules": {
    // ── Fronteras de capas (plugin local) ──
    "layers/layer-boundaries": "error",
    "component-order/order": "error",

    // ── Rutas prohibidas ──
    "eslint/no-restricted-imports": ["error", {
      "patterns": [
        {
          "group": ["rgf-ds/dist/*", "rgf-ds/src/*"],
          "message": "Importa desde `rgf-ds` o desde un subpath público (`rgf-ds/theme.css`), no desde dist/ ni src/."
        },
        {
          "group": ["**/packages/ui/**"],
          "message": "La librería se consume por su nombre de paquete: `rgf-ds`."
        }
      ]
    }],

    // ── Las reglas de tipado, React, imports y Tailwind se copian
    //    literalmente de rgf-website/.oxlintrc.json. Son la casa. ──
    "typescript/no-explicit-any": "error",
    "typescript/consistent-type-imports": ["error", { "prefer": "type-imports", "fixStyle": "inline-type-imports" }],
    "typescript/consistent-type-definitions": ["error", "type"],
    "typescript/no-floating-promises": "error",
    "typescript/switch-exhaustiveness-check": "error",
    "typescript/prefer-nullish-coalescing": "error",
    "typescript/prefer-optional-chain": "error",
    "react/exhaustive-deps": "error",
    "react/rules-of-hooks": "error",
    "react/jsx-boolean-value": ["error", "never"],
    "react/self-closing-comp": "error",
    "import/no-cycle": "error",
    "import/no-duplicates": "error",
    "tailwindcss/no-unknown-classes": "error",
    "tailwindcss/no-conflicting-classes": "error",
    "tailwindcss/no-hardcoded-colors": "error"
    // ... (resto idéntico al website)
  },

  "overrides": [
    {
      // La librería es código publicado: nada de console, nunca.
      "files": ["packages/ui/**"],
      "rules": { "eslint/no-console": "error" }
    },
    {
      // Los ejemplos del sitio son didácticos: cortos y literales a propósito.
      "files": ["apps/docs/src/content/**"],
      "rules": { "eslint/max-lines-per-function": "off" }
    },
    {
      // Scripts y plugins de lint caminan un AST sin tipos: todo es `any`.
      "files": ["tools/**", "**/scripts/**", "*.config.{ts,mts}"],
      "rules": {
        "eslint/no-console": "off",
        "typescript/no-explicit-any": "off",
        "typescript/no-unsafe-assignment": "off",
        "typescript/no-unsafe-member-access": "off",
        "typescript/no-unsafe-call": "off"
      }
    }
  ],

  "ignorePatterns": ["**/dist/**", "**/storybook-static/**", "**/.generated/**"]
}
```

```jsonc
// .oxfmtrc.json
{
  "$schema": "./node_modules/oxfmt/configuration_schema.json",

  // Defaults = Prettier (punto y coma, comillas dobles, trailing commas,
  // indent 2). Solo printWidth cambia: 100.
  "sortTailwindcss": {
    "stylesheet": "apps/docs/src/styles/index.css",
    "functions": ["cn", "clsx", "cva", "twMerge", "tw"],
    "attributes": ["classList"]
  },
  "sortImports": { "newlinesBetween": true, "internalPattern": ["@/", "rgf-ds"] },
  "sortPackageJson": true,
  "ignorePatterns": ["**/dist/**", "**/storybook-static/**", "**/.generated/**", "pnpm-lock.yaml"]
}
```

### Reglas de archivo y nombre

- **kebab-case** para archivos y carpetas (`date-range-picker.tsx`), **PascalCase**
  para componentes, **camelCase** para funciones y hooks.
- Un componente exportado por archivo como norma; las piezas que solo existen
  juntas (`Card`, `CardHeader`, `CardContent`) comparten archivo.
- **>250 líneas ⇒ carpeta** con `index.ts`. Afecta hoy a `sidebar`,
  `data-table-shell`, `chart`, `dropdown-menu`.
- Sin `utils.ts` cajón de sastre: `lib/cn.ts`, `lib/dates.ts`, `lib/storage.ts`.
  Un archivo, un tema.
- Comentarios en español, en el tono que ya tiene el repo: explican **por qué**,
  no qué hace la línea siguiente.

### TypeScript

```jsonc
// tsconfig.base.json — cada paquete lo extiende y solo añade lo suyo
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,   // nuevo: `arr[0]` es `T | undefined`
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true
  }
}
```

- `type` en lugar de `interface` (lo fuerza `consistent-type-definitions`).
- Sin `any`. Si de verdad no se conoce el tipo, `unknown` y se estrecha.
- `import type { ... }` inline, nunca un import de tipos con efecto secundario.
- **Dentro de `packages/ui` los imports son relativos, sin alias `@/`.** No es
  descuido: `tsc --emitDeclarationOnly` no reescribe rutas, así que un `@/` en
  un `.d.ts` publicado no resuelve en la máquina del consumidor. El alias `@/`
  sí se usa en `apps/docs`, que nunca se publica.

### React

- Orden de sentencias fijo dentro de componentes y hooks, verificado por
  `component-order/order`.
- Props: un `type Props = ...` nombrado por archivo; se extiende de
  `React.ComponentProps<"button">` cuando se envuelve un elemento nativo.
- `forwardRef` solo si hace falta; con React 19 `ref` es una prop normal.
- Todo módulo de la librería lleva `"use client"` — lo inyecta el banner de
  Rollup en el build, no se escribe a mano.
- Accesibilidad: es Base UI quien aporta roles y foco. Si un componente añade
  interacción propia, añade también su test de a11y.

### CSS y tokens

- **Cero colores literales en componentes.** Siempre tokens
  (`bg-card`, `text-muted-foreground`). Lo verifica
  `tailwindcss/no-hardcoded-colors`.
- Las variables nuevas se declaran en `styles/tokens.css` y se exponen a
  Tailwind en `styles/theme.css`. Un token sin par claro/oscuro está incompleto.
- Las clases se ordenan solas (oxfmt); no las ordenes a mano.
- `cn()` para componer clases; nunca concatenación de strings con condicionales.

---

## 5. El contrato público del paquete

### Exports nombrados en lugar de `export *`

```ts
// packages/ui/src/index.ts
export { Button, buttonVariants, type ButtonProps } from "./components/button";
export { Card, CardHeader, CardTitle, CardContent, CardFooter } from "./components/card";
// ...
```

Es más largo de escribir y es justo el punto: el archivo se convierte en el
inventario legible de la API. Con `export *` una colisión de nombres entre dos
componentes se resuelve en silencio y nadie se entera hasta que un consumidor
importa el símbolo equivocado.

### Subpath exports

Con `preserveModules`, `dist/` refleja `src/`, así que un comodín basta:

```jsonc
// packages/ui/package.json
"exports": {
  ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js" },
  "./theme.css": "./dist/styles/theme.css",
  "./tokens.css": "./dist/styles/tokens.css",
  "./styles.css": "./dist/styles/styles.css",
  "./fonts.css": "./dist/styles/fonts.css",
  "./components/*": { "types": "./dist/components/*.d.ts", "import": "./dist/components/*.js" },
  "./package.json": "./package.json"
}
```

Así `import { Button } from "rgf-ds/components/button"` funciona para quien
quiera evitar el barrel, y `rgf-ds/dist/...` sigue siendo privado.

### Versionado

- **Changesets.** Cada PR que cambia `packages/ui` incluye su changeset; el
  release genera `CHANGELOG.md` y publica.
- SemVer en serio: quitar un export o renombrar una prop es **major**. Cambiar
  un valor de token que altera el aspecto de las apps consumidoras, también.
- `pages/changelog.tsx` deja de contener texto y pasa a **leer `CHANGELOG.md`**.
  El campo `fixes` de los metadatos desaparece: su contenido es historia de
  versiones, no documentación de un componente.

### Dependencias

- **Decidir el motor de clases, y que sea el mismo en los dos repos.** Las dos
  opciones son buenas y la elección es una, no dos:
  - `cn` (de shadcn-ui, sin dependencias, compilado, más rápido) — lo que usa
    hoy la librería. Contra: sigue en `0.x`, así que conviene fijar la versión
    exacta en lugar de `^0.5.0` en un paquete publicado.
  - `clsx` + `tailwind-merge` — lo que usa `rgf-website`. Más verboso y dos
    dependencias, pero ambas en 1.x/3.x y ampliamente auditadas.

  Mi recomendación: conservar `cn` en la librería (es el motor que acompaña a
  shadcn, que es la base del design system) con versión fija, y alinear
  `rgf-website` a lo mismo. Lo que no debe quedarse es el archivo `lib/utils.ts`
  de una línea: pasa a `lib/cn.ts`, que es el único punto a tocar si algún día
  se cambia de motor.
- Toda dependencia de la librería se paga en el `node_modules` de quien la
  instala. Antes de añadir una, pregúntate si cabe en 30 líneas propias.
- `react`, `react-dom` y `tailwindcss` son **peer**, nunca `dependencies`.
- Versiones compartidas en un **catalog** de pnpm, para que el sitio y la
  librería no puedan divergir:

```yaml
# pnpm-workspace.yaml
packages:
  - packages/*
  - apps/*

catalog:
  react: 19.3.0
  react-dom: 19.3.0
  typescript: ~6.0.2
  tailwindcss: 4.3.5
  date-fns: ^4.4.0
  lucide-react: ^1.59.0
  recharts: ^3.11.3
  sonner: ^2.0.8
```

En cada `package.json`: `"recharts": "catalog:"`.

---

## 6. Calidad

### Scripts (raíz)

```jsonc
{
  "scripts": {
    "dev": "pnpm -F docs dev",
    "storybook": "pnpm -F docs storybook",
    "build": "pnpm -F rgf-ds build && pnpm -F docs build",
    "typecheck": "pnpm -r typecheck",
    "lint": "oxlint",
    "lint:fix": "oxlint --fix",
    "fmt": "oxfmt",
    "test": "vitest run",
    "test:a11y": "pnpm -F docs test:storybook",
    "check": "oxfmt --check && oxlint && pnpm -r typecheck && vitest run"
  },
  "engines": { "node": ">=22" }
}
```

`pnpm check` es la puerta: lo mismo que corre CI, en local, con un comando.

### Tests

Hoy no hay ninguno. El mínimo razonable para un design system:

- **Vitest + Testing Library** para lo que tiene lógica, no para lo que tiene
  aspecto: `lib/dates.ts`, `lib/storage.ts`, `use-persistent-state`, los
  providers (SSR y `localStorage` bloqueado — dos fallos que ya se han
  arreglado una vez y que nada impide reintroducir), y los componentes con
  estado propio (`input-otp`, `date-range-picker`, `data-table-shell`).
- **Storybook test-runner + axe** sobre las 50 historias ya generadas: es
  cobertura de accesibilidad casi gratis, y `addon-a11y` ya está instalado.
- Nada de snapshots de markup. Se rompen con cada cambio de clase y no afirman
  nada.

Los tests van junto al código: `button.test.tsx` al lado de `button.tsx`.

### CI

```yaml
# .github/workflows/ci.yml
name: ci
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .node-version, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm check
      - run: pnpm build
      - run: pnpm test:a11y
```

---

## 7. Plan de migración

Por fases, cada una verificable y commiteable por separado. El orden importa:
las primeras dos hacen que el resto sea reversible.

**Fase 0 — Red de seguridad**
1. `git init`, commit inicial del estado actual, remoto en GitHub.
2. `.node-version`, `engines`, `README.md` mínimo.

**Fase 1 — Tooling (sin tocar código de producto)**
3. Quitar `.prettierrc` y el script `eslint`. Instalar `oxlint`, `oxfmt`,
   `oxlint-tailwindcss`, `oxlint-tsgolint`.
4. Copiar `.oxlintrc.json` y `.oxfmtrc.json` (versiones de este documento).
5. Copiar `tools/oxlint-plugin-component-order.mjs` desde `rgf-website`.
6. Copiar `.vscode/{settings,extensions}.json` desde `rgf-website`.
7. **Commit aislado:** `pnpm fmt` sobre todo el repo. Solo formato, nada más.

**Fase 2 — Gestor de paquetes y versiones**
8. Migrar a pnpm: borrar `package-lock.json`, crear `pnpm-workspace.yaml` con
   el catalog, `pnpm install`.
9. Alinear las versiones duplicadas vía `catalog:`.
10. Actualizar `vercel.json` (`installCommand`/`buildCommand` con pnpm).

**Fase 3 — Capas de la librería**
11. Decidir el motor de clases (ver §5) y renombrar `lib/utils.ts` → `lib/cn.ts`;
    fijar la versión exacta si se queda `cn`.
12. Renombrar `shadcn-base.css` → `tokens.css`, `standalone.css` → `bundle.css`
    (y ajustar `theme.css` y `build-css.mjs`).
13. Escribir `tools/oxlint-plugin-layer-boundaries.mjs`, activarlo como `warn`,
    corregir lo que salga, subirlo a `error`.
14. Partir en carpetas los archivos de más de 250 líneas.
15. Convertir `index.ts` a exports nombrados; añadir los subpath exports.

**Fase 4 — Sitio de documentación**
16. Mover las historias generadas a `.generated/stories/`, añadirlas al
    `.gitignore` y apuntar `.storybook/main.ts` ahí.
17. `src/examples/` → `src/content/`, con un `meta.ts` por carpeta; reducir
    `docs-data.ts` a la lista de categorías y `registry.ts` a resolver el glob.
18. `src/index.css` → `src/styles/index.css`.

**Fase 5 — Calidad y publicación**
19. Vitest + los tests del mínimo descrito arriba.
20. Changesets, `CHANGELOG.md`, y `pages/changelog.tsx` leyéndolo.
21. `.github/workflows/ci.yml`.
22. `CONTRIBUTING.md` y `AGENTS.md`.

---

## 8. Checklist: añadir un componente

1. `packages/ui/src/components/<nombre>.tsx` — tokens, `cn()`, sin colores
   literales, sin importar `patterns/` ni el barrel.
2. Export **nombrado** en `src/index.ts`.
3. Test si tiene lógica o estado propio.
4. `apps/docs/src/content/<nombre>/meta.ts` + un ejemplo por caso de uso real.
5. `pnpm check` en verde.
6. Un changeset describiendo el cambio desde el punto de vista de quien lo
   instala, no desde el nuestro.
