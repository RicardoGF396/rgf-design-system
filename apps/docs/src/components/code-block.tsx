import { useState } from "react"
import { Check, Copy, FileCode2, Terminal } from "lucide-react"
import { Highlight, themes } from "prism-react-renderer"
import { cn } from "rgf-ds"

const theme = {
  ...themes.oneDark,
  plain: { ...themes.oneDark.plain, backgroundColor: "transparent", color: "#d4d4d8" },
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
      aria-label={copied ? "Copiado" : "Copiar código"}
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-white [&_svg]:size-3.5",
        className
      )}
    >
      {copied ? <Check className="text-emerald-400" /> : <Copy />}
    </button>
  )
}

// Bloque de código con resaltado, encabezado opcional y botón para copiar.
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
  /** Sin encabezado: botón de copiar flotante. */
  bare?: boolean
}) {
  const Icon = language === "bash" ? Terminal : FileCode2
  const showHeader = !bare
  return (
    <div
      className={cn(
        "group/code relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-200 shadow-sm dark:border-white/10 dark:bg-[oklch(0.17_0_0)]",
        className
      )}
    >
      {showHeader && (
        <div className="flex h-10 items-center gap-2 border-b border-white/[0.07] pr-1.5 pl-4 text-xs text-zinc-400">
          <Icon className="size-3.5" />
          <span className="font-mono">{title ?? labels[language] ?? language}</span>
          <CopyButton value={code.trimEnd()} className="ml-auto" />
        </div>
      )}
      {!showHeader && <CopyButton value={code.trimEnd()} className="absolute top-2 right-2 z-10" />}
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
    </div>
  )
}
