// cn: une clases y resuelve conflictos de Tailwind CSS v4.
//
//   cn("px-2 py-1 bg-muted", isActive && "bg-primary", className)
//
// 1. Acepta lo mismo que clsx: strings, números, arreglos y objetos
//    `{ clase: condición }`; ignora valores falsos.
// 2. Si dos clases fijan la misma propiedad con las mismas variantes
//    (`hover:`, `md:`, `data-open:`…), gana la última: `cn("p-2", "p-4")` → "p-4".
//    Las clases "cortas" pisan a las específicas que cubren:
//    `cn("px-2 pt-1", "p-4")` → "p-4".
// 3. Una clase que no reconoce (tus propias clases, `group/x`, etc.) nunca se
//    elimina.

export type ClassValue =
  | ClassArray
  | ClassDictionary
  | string
  | number
  | bigint
  | boolean
  | null
  | undefined
  // Base UI acepta `className={(state) => …}`; aquí se ignora (como en clsx).
  | ((...args: never[]) => unknown)
export type ClassDictionary = Record<string, unknown>
export type ClassArray = ClassValue[]

export function cn(...inputs: ClassValue[]): string {
  return mergeClasses(toClassString(inputs))
}

// ── 1. Unir ────────────────────────────────────────────────────────────────

function toClassString(value: ClassValue): string {
  if (!value) return ""
  if (typeof value === "string") return value
  if (typeof value === "number" || typeof value === "bigint") return String(value)
  if (typeof value === "boolean" || typeof value === "function") return ""
  let out = ""
  if (Array.isArray(value)) {
    for (const v of value) {
      const s = toClassString(v)
      if (s) out += (out ? " " : "") + s
    }
  } else {
    for (const key in value) {
      if (value[key]) out += (out ? " " : "") + key
    }
  }
  return out
}

// ── 2. Resolver conflictos ─────────────────────────────────────────────────

const cache = new Map<string, string>()

function mergeClasses(input: string): string {
  const cached = cache.get(input)
  if (cached !== undefined) return cached

  const classes = input.split(/\s+/).filter(Boolean)
  const taken = new Set<string>()
  const result: string[] = []

  // De derecha a izquierda: la primera vez que vemos un grupo, gana.
  for (let i = classes.length - 1; i >= 0; i--) {
    const cls = classes[i]
    const parsed = parse(cls)
    const group = parsed && groupOf(parsed.base)
    if (!parsed || !group) {
      result.push(cls)
      continue
    }
    const scope = parsed.modifiers + (parsed.important ? "!" : "") + "|"
    if (taken.has(scope + group)) continue
    taken.add(scope + group)
    for (const sub of conflicts[group] ?? []) taken.add(scope + sub)
    result.push(cls)
  }

  const out = result.reverse().join(" ")
  if (cache.size > 2000) cache.clear()
  cache.set(input, out)
  return out
}

type Parsed = { modifiers: string; base: string; important: boolean }

// Separa `md:hover:!-mt-2` en variantes ("hover:md"), base ("mt-2") e !important.
function parse(cls: string): Parsed | null {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < cls.length; i++) {
    const c = cls[i]
    if (c === "[" || c === "(") depth++
    else if (c === "]" || c === ")") depth--
    else if (c === ":" && depth === 0) {
      parts.push(cls.slice(start, i))
      start = i + 1
    }
  }
  let base = cls.slice(start)
  if (!base) return null

  let important = false
  if (base.startsWith("!")) {
    important = true
    base = base.slice(1)
  } else if (base.endsWith("!")) {
    important = true
    base = base.slice(0, -1)
  }
  if (base.startsWith("-")) base = base.slice(1)

  // El orden de las variantes normales no importa (`hover:md:` = `md:hover:`);
  // las arbitrarias (`[&_svg]:`) sí, así que en ese caso se respeta el orden.
  const modifiers = parts.some((p) => p.startsWith("[")) ? parts.join(":") : parts.sort().join(":")
  return { modifiers, base, important }
}

// ── Grupos ─────────────────────────────────────────────────────────────────

const keywords: Record<string, string> = {}
const kw = (group: string, list: string) => {
  for (const k of list.split(" ")) keywords[k] = group
}
kw("display", "block inline-block inline flex inline-flex grid inline-grid contents hidden table inline-table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row-group table-row flow-root list-item")
kw("position", "static fixed absolute relative sticky")
kw("visibility", "visible invisible collapse")
kw("isolation", "isolate isolation-auto")
kw("flex-direction", "flex-row flex-row-reverse flex-col flex-col-reverse")
kw("flex-wrap", "flex-wrap flex-wrap-reverse flex-nowrap")
kw("flex", "flex-1 flex-auto flex-initial flex-none")
kw("text-overflow", "truncate text-ellipsis text-clip")
kw("text-align", "text-left text-center text-right text-justify text-start text-end")
kw("text-wrap", "text-wrap text-nowrap text-balance text-pretty")
kw("text-transform", "uppercase lowercase capitalize normal-case")
kw("font-style", "italic not-italic")
kw("font-smoothing", "antialiased subpixel-antialiased")
kw("text-decoration-line", "underline overline line-through no-underline")
kw("sr", "sr-only not-sr-only")
kw("border-style", "border-solid border-dashed border-dotted border-double border-hidden border-none")
kw("border-collapse", "border-collapse border-separate")
kw("outline-style", "outline-none outline-hidden outline-solid outline-dashed outline-dotted outline-double")
kw("ring-inset", "ring-inset")
kw("bg-attachment", "bg-fixed bg-local bg-scroll")
kw("bg-repeat", "bg-repeat bg-no-repeat bg-repeat-x bg-repeat-y bg-repeat-round bg-repeat-space")
kw("bg-size", "bg-auto bg-cover bg-contain")
kw("bg-position", "bg-bottom bg-center bg-left bg-left-bottom bg-left-top bg-right bg-right-bottom bg-right-top bg-top")
kw("transition", "transition transition-all transition-colors transition-opacity transition-shadow transition-transform transition-none")
kw("resize", "resize resize-none resize-x resize-y")
kw("box-sizing", "box-border box-content")
kw("shadow", "shadow")
kw("rounded", "rounded")
kw("border-w", "border")
kw("ring-w", "ring")
kw("outline-w", "outline")
kw("grow", "grow")
kw("shrink", "shrink")

// Prefijos cuyo valor es libre: "min-w-0" → grupo "min-w".
const prefixes = new Set(
  (
    "p px py pt pr pb pl ps pe m mx my mt mr mb ml ms me " +
    "scroll-m scroll-mx scroll-my scroll-mt scroll-mr scroll-mb scroll-ml scroll-p scroll-px scroll-py scroll-pt scroll-pr scroll-pb scroll-pl " +
    "w min-w max-w h min-h max-h size inset inset-x inset-y top right bottom left start end " +
    "gap gap-x gap-y space-x space-y basis grow shrink order z opacity " +
    "translate translate-x translate-y scale scale-x scale-y rotate skew-x skew-y origin " +
    "cursor pointer-events select duration ease delay animate will-change " +
    "leading tracking whitespace break line-clamp list object aspect columns indent align " +
    "grid-cols grid-rows col col-span col-start col-end row row-span row-start row-end auto-cols auto-rows grid-flow " +
    "items justify justify-items justify-self content self place-content place-items place-self " +
    "overflow overflow-x overflow-y overscroll overscroll-x overscroll-y " +
    "blur backdrop-blur brightness contrast grayscale backdrop-brightness " +
    "underline-offset decoration-style decoration-thickness fill caret accent field-sizing appearance " +
    "outline-offset ring-offset tab-size touch"
  ).split(" ")
)

// Prefijos cuyo valor es una palabra clave: así `select-item` (una clase tuya)
// no se confunde con `select-none`.
const keywordValues: Record<string, Set<string>> = {}
const kv = (prefixList: string, values: string) => {
  for (const p of prefixList.split(" ")) keywordValues[p] = new Set(values.split(" "))
}
kv("select", "none text all auto")
kv("items", "start end center baseline stretch end-safe center-safe baseline-last")
kv("justify", "normal start end center between around evenly stretch end-safe center-safe")
kv("justify-items justify-self place-items place-self", "auto normal start end center stretch baseline end-safe center-safe")
kv("content place-content", "normal center start end between around evenly baseline stretch none end-safe center-safe")
kv("self", "auto start end center stretch baseline end-safe center-safe baseline-last")
kv("overflow overflow-x overflow-y", "auto hidden clip visible scroll")
kv("overscroll overscroll-x overscroll-y", "auto contain none")
kv("whitespace", "normal nowrap pre pre-line pre-wrap break-spaces")
kv("break", "normal all keep words")
kv("pointer-events", "none auto")
kv("list", "none disc decimal inside outside")
kv("object", "contain cover fill none scale-down bottom center left left-bottom left-top right right-bottom right-top top")
kv("origin", "center top top-right right bottom-right bottom bottom-left left top-left")
kv("align", "baseline top middle bottom text-top text-bottom sub super")
kv("field-sizing", "fixed content")
kv("appearance", "none auto")
kv("grid-flow", "row col dense row-dense col-dense")
kv("touch", "auto none pan-x pan-left pan-right pan-y pan-up pan-down pinch-zoom manipulation")
kv("leading", "none tight snug normal relaxed loose")
kv("tracking", "tighter tight normal wide wider widest")
kv("ease", "linear in out in-out initial")
kv("aspect", "auto square video")

// Prefijos que aceptan cualquier palabra (cursor-pointer, animate-spin…).
const anyValue = new Set(["cursor", "animate", "will-change"])

// Valores de tamaño/número que aceptan el resto de prefijos.
const sizeValue =
  /^(\d+(\.\d+)?|\d+\/\d+|\[.+\]|\(.+\)|auto|full|screen|px|min|max|fit|none|subgrid|svw|svh|lvw|lvh|dvw|dvh|lh|3xs|2xs|xs|sm|md|lg|xl|[2-7]xl|prose|first|last|span-full|start|end|initial|inherit)$/

function isValidValue(prefix: string, value: string) {
  if (!value) return false
  if (anyValue.has(prefix)) return true
  if (value.startsWith("[") || value.startsWith("(")) return true
  const keywords = keywordValues[prefix]
  if (keywords) return keywords.has(value) || /^\d+(\.\d+)?$/.test(value)
  return sizeValue.test(value)
}

const conflicts: Record<string, string[]> = {
  // En Tailwind v4, text-sm también fija el interlineado.
  "font-size": ["leading"],
  // line-clamp-* fija display: -webkit-box.
  "line-clamp": ["display"],
  p: ["px", "py", "pt", "pr", "pb", "pl", "ps", "pe"],
  px: ["pr", "pl", "ps", "pe"],
  py: ["pt", "pb"],
  m: ["mx", "my", "mt", "mr", "mb", "ml", "ms", "me"],
  mx: ["mr", "ml", "ms", "me"],
  my: ["mt", "mb"],
  "scroll-m": ["scroll-mx", "scroll-my", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
  "scroll-p": ["scroll-px", "scroll-py", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
  size: ["w", "h"],
  inset: ["inset-x", "inset-y", "top", "right", "bottom", "left", "start", "end"],
  "inset-x": ["right", "left"],
  "inset-y": ["top", "bottom"],
  gap: ["gap-x", "gap-y"],
  overflow: ["overflow-x", "overflow-y"],
  overscroll: ["overscroll-x", "overscroll-y"],
  scale: ["scale-x", "scale-y"],
  flex: ["grow", "shrink", "basis"],
  rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
  "rounded-s": ["rounded-ss", "rounded-es"],
  "rounded-e": ["rounded-se", "rounded-ee"],
  "rounded-t": ["rounded-tl", "rounded-tr"],
  "rounded-r": ["rounded-tr", "rounded-br"],
  "rounded-b": ["rounded-br", "rounded-bl"],
  "rounded-l": ["rounded-tl", "rounded-bl"],
  "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
  "border-w-x": ["border-w-r", "border-w-l"],
  "border-w-y": ["border-w-t", "border-w-b"],
  "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
  "border-color-x": ["border-color-r", "border-color-l"],
  "border-color-y": ["border-color-t", "border-color-b"],
}

const sizeWords = /^(xs|sm|base|md|lg|xl|[2-9]xl)$/
const shadowSizes = /^(2xs|xs|sm|md|lg|xl|2xl|none|inner)$/
const fontWeights = /^(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/
const integer = /^\d+$/
const fraction = /^\d+\/\d+$/
const lengthLike = /^\[?(length:|number:|percentage:)?-?[\d.]+(px|r?em|%|vw|vh|svh|dvh|lvh|ch|ex|pt|cm|mm|in)?\]?$|^\[(length|number|percentage):/
const hasUnitFn = /^\[(min|max|clamp|calc)\(/

// ¿Es un valor arbitrario de tamaño (`[0.8rem]`, `[length:var(--x)]`) y no de color?
function isLengthValue(value: string) {
  return lengthLike.test(value) || hasUnitFn.test(value)
}

// Grupo de propiedad CSS de una utilidad sin variantes, o null si no se conoce.
function groupOf(base: string): string | null {
  if (keywords[base]) return keywords[base]

  // Propiedad arbitraria: [--mi-var:valor] o [mask-type:alpha]
  if (base.startsWith("[") && base.endsWith("]")) {
    const colon = base.indexOf(":")
    return colon > 0 ? `arbitrary:${base.slice(1, colon)}` : null
  }

  const dash = base.indexOf("-")
  if (dash < 0) return null
  const head = base.slice(0, dash)
  const rest = base.slice(dash + 1)
  const value = rest.split("/")[0] // sin opacidad: bg-black/10 → black

  switch (head) {
    case "text":
      if (sizeWords.test(value) || isLengthValue(value)) return "font-size"
      return "text-color"
    case "font":
      if (fontWeights.test(value) || integer.test(value) || value.startsWith("[number:") || /^\[\d+\]$/.test(value)) return "font-weight"
      if (value.startsWith("stretch")) return "font-stretch"
      return "font-family"
    case "bg":
      if (/^(linear|radial|conic|gradient|none)/.test(value) || value.startsWith("[url(") || value.startsWith("[image:")) return "bg-image"
      if (value.startsWith("clip-")) return "bg-clip"
      if (value.startsWith("origin-")) return "bg-origin"
      if (value.startsWith("blend-")) return "bg-blend"
      if (value.startsWith("position-") || value.startsWith("[position:")) return "bg-position"
      if (value.startsWith("size-") || value.startsWith("[size:")) return "bg-size"
      return "bg-color"
    case "border": {
      const side = rest.match(/^(x|y|s|e|t|r|b|l)(?:-(.+))?$/)
      if (side) {
        const v = side[2]
        if (v === undefined || integer.test(v) || isLengthValue(v)) return `border-w-${side[1]}`
        return `border-color-${side[1]}`
      }
      if (rest.startsWith("spacing")) return "border-spacing"
      if (integer.test(value) || isLengthValue(value)) return "border-w"
      return "border-color"
    }
    case "rounded": {
      const corner = rest.match(/^(s|e|t|r|b|l|ss|se|ee|es|tl|tr|br|bl)(?:-|$)/)
      return corner ? `rounded-${corner[1]}` : "rounded"
    }
    case "ring":
      if (rest.startsWith("offset-")) {
        const v = rest.slice(7)
        return integer.test(v) || isLengthValue(v) ? "ring-offset-w" : "ring-offset-color"
      }
      return integer.test(value) || isLengthValue(value) ? "ring-w" : "ring-color"
    case "outline":
      if (rest.startsWith("offset-")) return "outline-offset"
      return integer.test(value) || isLengthValue(value) ? "outline-w" : "outline-color"
    case "shadow":
      return shadowSizes.test(value) || value.startsWith("[") && !value.startsWith("[color:") ? "shadow" : "shadow-color"
    case "inset":
      if (rest.startsWith("shadow")) return rest === "shadow" || shadowSizes.test(rest.slice(7)) ? "inset-shadow" : "inset-shadow-color"
      if (rest.startsWith("ring")) return "inset-ring"
      break
    case "stroke":
      return integer.test(value) || isLengthValue(value) ? "stroke-w" : "stroke-color"
    case "decoration":
      if (/^(solid|double|dotted|dashed|wavy)$/.test(value)) return "decoration-style"
      if (integer.test(value) || value === "auto" || value === "from-font" || isLengthValue(value)) return "decoration-thickness"
      return "decoration-color"
    case "flex":
      if (fraction.test(value) || integer.test(value) || value.startsWith("[")) return "flex"
      break
    case "transition":
      return "transition"
  }

  // Prefijo más largo conocido: "gap-x-2" → "gap-x", "min-w-0" → "min-w".
  const segments = base.split("-")
  for (let n = segments.length - 1; n >= 1; n--) {
    const prefix = segments.slice(0, n).join("-")
    if (prefixes.has(prefix)) return isValidValue(prefix, segments.slice(n).join("-")) ? prefix : null
  }
  return null
}
