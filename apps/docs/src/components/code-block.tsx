import { useState } from "react"
import { Check, Copy, FileCode2, Terminal } from "lucide-react"
import { Highlight, type PrismTheme } from "prism-react-renderer"
import { cn } from "rgf-ds"

// Colors come from CSS variables (--code-*, in index.css), so the block
// follows the light/dark theme without re-rendering.
const token = (name: string) => `var(--code-${name})`
const theme: PrismTheme = {
  plain: { color: token("plain"), backgroundColor: "transparent" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: token("comment"), fontStyle: "italic" } },
    { types: ["keyword", "selector", "important", "atrule", "rule"], style: { color: token("keyword") } },
    { types: ["string", "char", "template-string", "attr-value", "url", "inserted"], style: { color: token("string") } },
    { types: ["function"], style: { color: token("function") } },
    { types: ["tag", "deleted"], style: { color: token("tag") } },
    { types: ["attr-name", "property"], style: { color: token("attr") } },
    { types: ["number", "boolean", "constant", "symbol", "unit"], style: { color: token("number") } },
    { types: ["class-name", "maybe-class-name", "builtin"], style: { color: token("type") } },
    { types: ["operator", "entity"], style: { color: token("operator") } },
    { types: ["punctuation"], style: { color: token("punctuation") } },
  ],
}

const labels: Record<string, string> = { bash: "Terminal", css: "CSS", tsx: "TSX", ts: "TypeScript" }

export function CopyButton({ value, className }: { value: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code"}
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground [&_svg]:size-3.5",
        className
      )}
    >
      {copied ? <Check className="text-success" /> : <Copy />}
    </button>
  )
}

// Highlighted code block with an optional header and a copy button.
export function CodeBlock({
  code,
  language = "tsx",
  title,
  className,
  bare = false,
}: {
  code: string
  language?: string
  title?: string
  className?: string
  /** No header: floating copy button. */
  bare?: boolean
}) {
  const Icon = language === "bash" ? Terminal : FileCode2
  const body = (
    <Highlight code={code.trimEnd()} language={language} theme={theme}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre className={cn("max-h-[32rem] overflow-auto px-4 py-3.5 font-mono text-[0.8rem] leading-6", bare && "pr-12")}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
    </Highlight>
  )

  // Sin cabecera: solo el panel (p. ej. dentro de ComponentPreview, que ya
  // pone el marco), con el botón de copiar flotando.
  if (bare) {
    return (
      <div className={cn("group/code relative bg-code text-[var(--code-plain)]", className)}>
        <CopyButton value={code.trimEnd()} className="absolute top-2 right-2 z-10" />
        {body}
      </div>
    )
  }

  // Marco con la cabecera encima y el código en un panel incrustado.
  return (
    <div className={cn("group/code frame not-prose", className)}>
      <div className="flex h-9 items-center gap-2 pr-0.5 pl-3 text-xs text-muted-foreground">
        <Icon className="size-3.5" />
        <span>{title ?? labels[language] ?? language}</span>
        <CopyButton value={code.trimEnd()} className="ml-auto" />
      </div>
      <div className="frame-panel bg-code text-[var(--code-plain)]">{body}</div>
    </div>
  )
}
