"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { cn } from "../lib/cn"
import { CircleCheckIcon, InfoIcon, LoaderIcon, OctagonXIcon, TriangleAlertIcon, XIcon } from "../icons"
import { useLocale } from "../lib/locale"

// ── Avisos efímeros (toasts) ───────────────────────────────────────────────
//
// Monta <Toaster /> una vez en la raíz y dispara avisos desde cualquier parte:
//
//   toast("Pedido archivado", { description: "…", action: { label: "Deshacer", onClick } })
//   toast.success("Cambios guardados")
//   toast.promise(guardar(), { loading: "Guardando…", success: "Listo", error: "Falló" })
//
// Se apilan en la esquina; al pasar el mouse (o con alt+T) se despliegan y el
// tiempo se pausa. En pantallas táctiles se descartan deslizando.

export type ToastType = "default" | "success" | "error" | "warning" | "info" | "loading"
export type ToastId = string | number

export type ToastAction = {
  label: React.ReactNode
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void
}

export type ToastOptions = {
  /** Reutiliza un id para actualizar un aviso existente en lugar de crear otro. */
  id?: ToastId
  description?: React.ReactNode
  /** Botón principal (p. ej. "Deshacer"). Cierra el aviso al pulsarlo. */
  action?: ToastAction
  /** Botón secundario. Cierra el aviso al pulsarlo. */
  cancel?: ToastAction
  /** Milisegundos visibles; `Infinity` lo deja fijo. */
  duration?: number
  icon?: React.ReactNode
  /** `false` impide cerrarlo deslizando o con el botón de cerrar. */
  dismissible?: boolean
  className?: string
  onDismiss?: (toast: ToastData) => void
  onAutoClose?: (toast: ToastData) => void
}

export type ToastData = ToastOptions & {
  id: ToastId
  type: ToastType
  title: React.ReactNode
  /** Cambia cada vez que el aviso se actualiza (reinicia el tiempo). */
  updatedAt: number
  dismissed: boolean
}

// ── Estado global ──────────────────────────────────────────────────────────

let toasts: ToastData[] = []
let counter = 0
const listeners = new Set<() => void>()

function setToasts(next: ToastData[]) {
  toasts = next
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getSnapshot = () => toasts
const getServerSnapshot = (): ToastData[] => []

function upsert(type: ToastType, title: React.ReactNode, options: ToastOptions = {}): ToastId {
  const id = options.id ?? ++counter
  const existing = toasts.find((t) => t.id === id)
  const data: ToastData = { ...existing, ...options, id, type, title, updatedAt: Date.now(), dismissed: false }
  setToasts(existing ? toasts.map((t) => (t.id === id ? data : t)) : [data, ...toasts])
  return id
}

function dismiss(id?: ToastId) {
  setToasts(toasts.map((t) => (id === undefined || t.id === id ? { ...t, dismissed: true } : t)))
}

function remove(id: ToastId) {
  setToasts(toasts.filter((t) => t.id !== id))
}

type PromiseMessages<T> = {
  loading: React.ReactNode
  success: React.ReactNode | ((data: T) => React.ReactNode)
  error: React.ReactNode | ((error: unknown) => React.ReactNode)
} & Omit<ToastOptions, "id">

function toastPromise<T>(promise: Promise<T> | (() => Promise<T>), messages: PromiseMessages<T>): ToastId {
  const { loading, success, error, ...options } = messages
  const id = upsert("loading", loading, options)
  const running = typeof promise === "function" ? promise() : promise
  running.then(
    (data) => upsert("success", typeof success === "function" ? success(data) : success, { ...options, id }),
    (err: unknown) => upsert("error", typeof error === "function" ? error(err) : error, { ...options, id })
  )
  return id
}

type ToastFn = (title: React.ReactNode, options?: ToastOptions) => ToastId

/** Dispara un aviso. Necesita un `<Toaster />` montado en la app. */
export const toast = Object.assign(((title, options) => upsert("default", title, options)) as ToastFn, {
  message: ((title, options) => upsert("default", title, options)) as ToastFn,
  success: ((title, options) => upsert("success", title, options)) as ToastFn,
  error: ((title, options) => upsert("error", title, options)) as ToastFn,
  warning: ((title, options) => upsert("warning", title, options)) as ToastFn,
  info: ((title, options) => upsert("info", title, options)) as ToastFn,
  loading: ((title, options) => upsert("loading", title, options)) as ToastFn,
  promise: toastPromise,
  /** Cierra un aviso, o todos si no se pasa id. */
  dismiss,
})

// ── Toaster ────────────────────────────────────────────────────────────────

export type ToasterPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"

export type ToasterProps = {
  position?: ToasterPosition
  /** Duración por defecto en ms. */
  duration?: number
  /** Cuántos avisos se ven apilados a la vez. */
  visibleToasts?: number
  /** Muestra un botón para cerrar en cada aviso. */
  closeButton?: boolean
  /** Siempre desplegados, sin apilar. */
  expand?: boolean
  /** Separación entre avisos desplegados, en px. */
  gap?: number
  className?: string
  /** Nombre accesible de la región. */
  label?: string
}

const EXIT_MS = 200
const SWIPE_THRESHOLD = 45

const icons: Partial<Record<ToastType, React.ReactNode>> = {
  success: <CircleCheckIcon className="text-success" />,
  error: <OctagonXIcon className="text-destructive" />,
  warning: <TriangleAlertIcon className="text-warning" />,
  info: <InfoIcon className="text-info" />,
  loading: <LoaderIcon className="animate-spin text-muted-foreground" />,
}

function Toaster({
  position = "bottom-right",
  duration = 4000,
  visibleToasts = 3,
  closeButton = false,
  expand = false,
  gap = 14,
  className,
  label,
}: ToasterProps) {
  const msg = useLocale()
  const list = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [mounted, setMounted] = React.useState(false)
  const [hovered, setHovered] = React.useState(false)
  const [hidden, setHidden] = React.useState(false)
  const [heights, setHeights] = React.useState<Record<string, number>>({})
  const listRef = React.useRef<HTMLOListElement>(null)

  React.useEffect(() => {
    setMounted(true)
    const onVisibility = () => setHidden(document.hidden)
    // alt+T lleva el foco a los avisos; Escape lo regresa.
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.code === "KeyT") {
        e.preventDefault()
        listRef.current?.focus()
      }
      if (e.key === "Escape" && listRef.current?.contains(document.activeElement)) {
        ;(document.activeElement as HTMLElement).blur()
        setHovered(false)
      }
    }
    document.addEventListener("visibilitychange", onVisibility)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("visibilitychange", onVisibility)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  // Sin avisos no hay nada que mantener desplegado.
  React.useEffect(() => {
    if (list.length === 0) setHovered(false)
  }, [list.length])

  const setHeight = React.useCallback((id: ToastId, height: number) => {
    setHeights((h) => (h[id] === height ? h : { ...h, [id]: height }))
  }, [])

  if (!mounted) return null

  const [y, x] = position.split("-") as ["top" | "bottom", "left" | "center" | "right"]
  const expanded = expand || hovered
  const visible = list.filter((t) => !t.dismissed)
  const frontHeight = visible[0] ? (heights[visible[0].id] ?? 0) : 0

  return createPortal(
    <section aria-label={`${label ?? msg.toast.region} (alt+T)`} data-slot="toaster">
      <ol
        ref={listRef}
        tabIndex={-1}
        data-y={y}
        data-x={x}
        data-expanded={expanded || undefined}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(false)
        }}
        style={{ "--gap": `${gap}px`, "--front-height": `${frontHeight}px` } as React.CSSProperties}
        className={cn(
          "fixed z-[100] m-0 w-[22rem] list-none p-0 outline-none",
          "data-[y=bottom]:bottom-6 data-[y=top]:top-6 data-[x=left]:left-6 data-[x=right]:right-6 data-[x=center]:left-1/2 data-[x=center]:-translate-x-1/2",
          "max-sm:inset-x-4 max-sm:w-auto max-sm:translate-x-0 max-sm:data-[y=bottom]:bottom-4 max-sm:data-[y=top]:top-4",
          className
        )}
      >
        {list.map((t) => {
          const index = visible.indexOf(t)
          // Distancia al borde cuando están desplegados: suma de los de enfrente.
          let offset = 0
          for (let i = 0; i < index; i++) offset += (heights[visible[i].id] ?? 0) + gap
          return (
            <ToastItem
              key={t.id}
              toast={t}
              index={index}
              y={y}
              offset={offset}
              expanded={expanded}
              hiddenByLimit={index >= visibleToasts}
              paused={expanded || hidden}
              defaultDuration={duration}
              closeButton={closeButton}
              onHeight={setHeight}
            />
          )
        })}
      </ol>
    </section>,
    document.body
  )
}

function ToastItem({
  toast: t,
  index,
  y,
  offset,
  expanded,
  hiddenByLimit,
  paused,
  defaultDuration,
  closeButton,
  onHeight,
}: {
  toast: ToastData
  index: number
  y: "top" | "bottom"
  offset: number
  expanded: boolean
  hiddenByLimit: boolean
  paused: boolean
  defaultDuration: number
  closeButton: boolean
  onHeight: (id: ToastId, height: number) => void
}) {
  const msg = useLocale()
  const contentRef = React.useRef<HTMLDivElement>(null)
  const [entered, setEntered] = React.useState(false)
  const [swipe, setSwipe] = React.useState(0)
  const [swipedOut, setSwipedOut] = React.useState(false)
  const [dragging, setDragging] = React.useState(false)
  const drag = React.useRef<{ x: number; time: number } | null>(null)
  const duration = t.duration ?? defaultDuration
  const remaining = React.useRef(duration)
  const dismissible = t.dismissible !== false

  // Medir la altura natural del contenido para apilar/desplegar.
  React.useLayoutEffect(() => {
    const el = contentRef.current
    if (!el) return
    onHeight(t.id, el.offsetHeight)
    const observer = new ResizeObserver(() => onHeight(t.id, el.offsetHeight))
    observer.observe(el)
    return () => observer.disconnect()
  }, [t.id, onHeight])

  // Entrada: un cuadro después de montarse, para que la transición ocurra.
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  // Al actualizarse (p. ej. promise resuelta) el tiempo vuelve a empezar.
  React.useEffect(() => {
    remaining.current = duration
  }, [t.updatedAt, duration])

  // Cierre automático, pausado al desplegar o con la pestaña oculta.
  React.useEffect(() => {
    if (t.dismissed || paused || t.type === "loading" || duration === Infinity) return
    const start = Date.now()
    const timer = setTimeout(() => {
      t.onAutoClose?.(t)
      dismiss(t.id)
    }, remaining.current)
    return () => {
      clearTimeout(timer)
      remaining.current -= Date.now() - start
    }
  }, [t, paused, duration])

  // Salida: esperar la transición y quitarlo del estado.
  React.useEffect(() => {
    if (!t.dismissed) return
    const timer = setTimeout(() => {
      t.onDismiss?.(t)
      remove(t.id)
    }, EXIT_MS)
    return () => clearTimeout(timer)
  }, [t])

  const close = () => dismiss(t.id)

  const onPointerDown = (e: React.PointerEvent<HTMLLIElement>) => {
    if (!dismissible || e.button !== 0 || (e.target as HTMLElement).closest("button")) return
    drag.current = { x: e.clientX, time: Date.now() }
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent<HTMLLIElement>) => {
    if (drag.current) setSwipe(e.clientX - drag.current.x)
  }
  const onPointerUp = () => {
    if (!drag.current) return
    const velocity = Math.abs(swipe) / Math.max(1, Date.now() - drag.current.time)
    drag.current = null
    setDragging(false)
    if (Math.abs(swipe) >= SWIPE_THRESHOLD || velocity > 0.11) {
      setSwipedOut(true)
      close()
    } else {
      setSwipe(0)
    }
  }

  const dir = y === "bottom" ? -1 : 1
  const front = index === 0
  const leaving = t.dismissed
  let transform: string
  if (!entered) transform = `translateY(${-dir * 100}%)`
  else if (swipedOut) transform = `translateX(${swipe > 0 ? 110 : -110}%)`
  else if (leaving) transform = `translateY(${-dir * 30}%) scale(0.96)`
  else if (expanded) transform = `translateY(${dir * offset}px) translateX(${swipe}px)`
  else transform = `translateY(${dir * index * 14}px) scale(${1 - index * 0.05}) translateX(${swipe}px)`

  const icon = t.icon ?? icons[t.type]

  return (
    <li
      data-slot="toast"
      data-type={t.type}
      data-front={front || undefined}
      role={t.type === "error" ? "alert" : "status"}
      aria-atomic="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        transform,
        zIndex: 100 - Math.max(index, 0),
        opacity: !entered || leaving || hiddenByLimit ? 0 : 1,
        // Apilados, los de atrás toman la altura del de enfrente.
        height: !front && !expanded && !leaving ? "var(--front-height)" : undefined,
        transformOrigin: y === "bottom" ? "top center" : "bottom center",
        pointerEvents: hiddenByLimit || leaving ? "none" : undefined,
        transition: dragging ? "none" : undefined,
      }}
      className={cn(
        "group/toast absolute inset-x-0 overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/10 select-none touch-pan-y",
        "transition-[transform,opacity,height] duration-300 ease-[cubic-bezier(0.21,1.02,0.73,1)] motion-reduce:transition-none",
        y === "bottom" ? "bottom-0" : "top-0",
        // Relleno invisible entre avisos desplegados para no perder el hover.
        "after:absolute after:inset-x-0 after:h-(--gap) after:content-['']",
        y === "bottom" ? "after:bottom-full" : "after:top-full",
        t.className
      )}
    >
      <div
        ref={contentRef}
        className={cn(
          "flex items-start gap-2.5 p-4 text-[0.8125rem] leading-snug transition-opacity duration-200",
          // Apilados, solo se lee el de enfrente.
          !front && !expanded && "opacity-0"
        )}
      >
        {icon && <span className="mt-px flex shrink-0 [&_svg]:size-4">{icon}</span>}
        <div className="min-w-0 flex-1">
          <div className="font-medium">{t.title}</div>
          {t.description && <div className="mt-0.5 text-muted-foreground">{t.description}</div>}
        </div>
        {(t.cancel || t.action) && (
          <div className="flex shrink-0 items-center gap-1.5 self-center">
            {t.cancel && (
              <button
                type="button"
                className="h-6 rounded-md px-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                onClick={(e) => {
                  t.cancel!.onClick(e)
                  close()
                }}
              >
                {t.cancel.label}
              </button>
            )}
            {t.action && (
              <button
                type="button"
                className="h-6 rounded-md bg-primary px-2 text-xs font-medium text-primary-foreground hover:bg-primary/85"
                onClick={(e) => {
                  t.action!.onClick(e)
                  if (!e.defaultPrevented) close()
                }}
              >
                {t.action.label}
              </button>
            )}
          </div>
        )}
        {closeButton && dismissible && (
          <button
            type="button"
            aria-label={msg.toast.close}
            onClick={close}
            className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity group-hover/toast:opacity-100 hover:bg-muted hover:text-foreground focus-visible:opacity-100 [&_svg]:size-3"
          >
            <XIcon />
          </button>
        )}
      </div>
    </li>
  )
}

export { Toaster }
