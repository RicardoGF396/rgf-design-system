"use client"

import * as React from "react"

import { cn } from "../lib/cn"
import { CheckIcon, SearchIcon } from "../icons"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog"
import { InputGroup, InputGroupAddon } from "./input-group"
import { useLocale } from "../lib/locale"

// ── Command: lista filtrable con navegación por teclado ─────────────────────
//
//   <Command>
//     <CommandInput placeholder="Buscar…" />
//     <CommandList>
//       <CommandEmpty>Sin resultados.</CommandEmpty>
//       <CommandGroup heading="Páginas">
//         <CommandItem onSelect={…}>Inicio</CommandItem>
//       </CommandGroup>
//     </CommandList>
//   </Command>
//
// Al escribir, los elementos se filtran y se ordenan por relevancia (los grupos
// también). Flechas / Inicio / Fin para moverse, Enter para elegir. Los
// elementos filtrados se ocultan con `hidden` en vez de desmontarse, así el
// orden visual se resuelve con CSS `order` sin mover nodos del DOM.

export type CommandFilter = (value: string, search: string, keywords?: string[]) => number

type ItemRecord = {
  id: string
  value: string
  keywords: string[]
  groupId: string | null
  disabled: boolean
  forceMount: boolean
  el: HTMLElement | null
  onSelect: React.RefObject<((value: string) => void) | undefined>
}

type GroupRecord = { id: string; el: HTMLElement | null; forceMount: boolean }

type CommandState = {
  search: string
  selectedId: string | null
  /** Puntaje de cada elemento; 0 = oculto. */
  scores: Map<string, number>
  /** Orden CSS de grupos y elementos sueltos (dentro de la lista) y de cada elemento (dentro de su grupo). */
  order: Map<string, number>
  visibleGroups: Set<string>
  visibleCount: number
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()

/** Filtro por defecto: exacto > prefijo > inicio de palabra > subcadena > letras en orden. */
export const defaultCommandFilter: CommandFilter = (value, search, keywords = []) => {
  const query = normalize(search)
  if (!query) return 1
  const score = (text: string, fuzzy: boolean) => {
    const t = normalize(text)
    if (!t) return 0
    if (t === query) return 1
    if (t.startsWith(query)) return 0.9
    if (new RegExp(`[\\s\\-_/.]${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(t)) return 0.8
    if (t.includes(query)) return 0.7
    const words = query.split(/\s+/)
    if (words.length > 1 && words.every((w) => t.includes(w))) return 0.6
    if (!fuzzy) return 0
    // Letras en orden ("cfg" → "configuración"), solo sobre el valor.
    let i = 0
    for (const char of t) if (char === query[i]) i++
    return i === query.length ? 0.1 + 0.3 * (query.length / t.length) : 0
  }
  let best = score(value, true)
  for (const k of keywords) best = Math.max(best, score(k, false) * 0.9)
  return best
}

function compareDom(a: HTMLElement | null, b: HTMLElement | null) {
  if (!a || !b || a === b) return 0
  return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
}

class CommandStore {
  items = new Map<string, ItemRecord>()
  groups = new Map<string, GroupRecord>()
  listeners = new Set<() => void>()
  filter: CommandFilter = defaultCommandFilter
  shouldFilter = true
  onSelectedChange?: (value: string) => void
  state: CommandState = {
    search: "",
    selectedId: null,
    scores: new Map(),
    order: new Map(),
    visibleGroups: new Set(),
    visibleCount: 0,
  }
  private scheduled = false
  private searchChanged = true

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private emit() {
    for (const listener of this.listeners) listener()
  }

  /** Recalcula en un microtask: muchos elementos registrándose = un solo cálculo. */
  schedule() {
    if (this.scheduled) return
    this.scheduled = true
    queueMicrotask(() => {
      this.scheduled = false
      this.recompute()
    })
  }

  setSearch(search: string) {
    if (search === this.state.search) return
    this.state = { ...this.state, search }
    this.searchChanged = true
    this.schedule()
  }

  private recompute() {
    const { search } = this.state
    const filtering = this.shouldFilter && search.trim() !== ""
    const scores = new Map<string, number>()
    const groupScore = new Map<string, number>()
    let visibleCount = 0

    for (const item of this.items.values()) {
      const score = !filtering || item.forceMount ? 1 : this.filter(item.value, search, item.keywords)
      scores.set(item.id, score)
      if (score > 0) {
        visibleCount++
        if (item.groupId) groupScore.set(item.groupId, Math.max(groupScore.get(item.groupId) ?? 0, score))
      }
    }

    const visibleGroups = new Set<string>()
    for (const group of this.groups.values()) {
      if (group.forceMount || (groupScore.get(group.id) ?? 0) > 0) visibleGroups.add(group.id)
    }

    // Orden: por puntaje (si se está buscando) y, a igualdad, por posición en el DOM.
    const order = new Map<string, number>()
    if (filtering) {
      type Entry = { id: string; score: number; el: HTMLElement | null }
      const byScore = (a: Entry, b: Entry) => b.score - a.score || compareDom(a.el, b.el)
      const top: Entry[] = []
      for (const group of this.groups.values()) top.push({ id: group.id, score: groupScore.get(group.id) ?? 0, el: group.el })
      const inGroup = new Map<string, Entry[]>()
      for (const item of this.items.values()) {
        const entry = { id: item.id, score: scores.get(item.id) ?? 0, el: item.el }
        if (item.groupId) {
          if (!inGroup.has(item.groupId)) inGroup.set(item.groupId, [])
          inGroup.get(item.groupId)!.push(entry)
        } else top.push(entry)
      }
      top.sort(byScore).forEach((e, i) => order.set(e.id, i))
      for (const list of inGroup.values()) list.sort(byScore).forEach((e, i) => order.set(e.id, i))
    }

    this.state = { ...this.state, scores, order, visibleGroups, visibleCount }

    // Al cambiar la búsqueda (o si el elegido desapareció), elegir el primero.
    const selected = this.state.selectedId
    if (this.searchChanged || !selected || !((scores.get(selected) ?? 0) > 0)) {
      this.searchChanged = false
      this.select(this.ordered()[0]?.id ?? null, false)
    }
    this.emit()
  }

  /** Elementos visibles y habilitados, en el orden en que se ven. */
  ordered(): ItemRecord[] {
    const { scores, order } = this.state
    const containerOf = (item: ItemRecord) => (item.groupId ? this.groups.get(item.groupId)?.el ?? null : item.el)
    const containerOrder = (item: ItemRecord) => order.get(item.groupId ?? item.id) ?? 0
    return [...this.items.values()]
      .filter((item) => (scores.get(item.id) ?? 0) > 0 && !item.disabled && item.el)
      .sort(
        (a, b) =>
          containerOrder(a) - containerOrder(b) ||
          compareDom(containerOf(a), containerOf(b)) ||
          (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0) ||
          compareDom(a.el, b.el)
      )
  }

  select(id: string | null, notify = true) {
    if (id === this.state.selectedId) return
    this.state = { ...this.state, selectedId: id }
    const item = id ? this.items.get(id) : undefined
    if (item) this.onSelectedChange?.(item.value)
    if (notify) this.emit()
  }

  move(step: 1 | -1, loop: boolean) {
    const list = this.ordered()
    if (list.length === 0) return
    const index = list.findIndex((item) => item.id === this.state.selectedId)
    let next = index + step
    if (index === -1) next = step === 1 ? 0 : list.length - 1
    if (next < 0) next = loop ? list.length - 1 : 0
    if (next >= list.length) next = loop ? 0 : list.length - 1
    this.focusItem(list[next])
  }

  edge(which: "first" | "last") {
    const list = this.ordered()
    const item = which === "first" ? list[0] : list[list.length - 1]
    if (item) this.focusItem(item)
  }

  private focusItem(item: ItemRecord) {
    this.select(item.id)
    // Si es el primero de su grupo, que también se vea el encabezado.
    const group = item.groupId ? this.groups.get(item.groupId)?.el : null
    const first = this.ordered().find((i) => i.groupId === item.groupId)
    if (group && first?.id === item.id) group.scrollIntoView({ block: "nearest" })
    else item.el?.scrollIntoView({ block: "nearest" })
  }

  trigger() {
    const item = this.state.selectedId ? this.items.get(this.state.selectedId) : undefined
    if (item && !item.disabled) item.onSelect.current?.(item.value)
  }
}

type CommandContextValue = { store: CommandStore; listId: string; inputId: string; label?: string }

const CommandContext = React.createContext<CommandContextValue | null>(null)
const GroupContext = React.createContext<string | null>(null)

function useCommand() {
  const ctx = React.useContext(CommandContext)
  if (!ctx) throw new Error("Los componentes Command* deben ir dentro de <Command> (o <CommandDialog>).")
  return ctx
}

function useCommandState<T>(selector: (state: CommandState) => T): T {
  const { store } = useCommand()
  return React.useSyncExternalStore(
    store.subscribe,
    () => selector(store.state),
    () => selector(store.state)
  )
}

type CommandProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  /** Nombre accesible de la lista. */
  label?: string
  /** `false` desactiva el filtrado: tú decides qué elementos renderizar. */
  shouldFilter?: boolean
  /** Puntaje de 0 a 1 para cada elemento; 0 lo oculta. */
  filter?: CommandFilter
  /** Valor del elemento resaltado (controlado). */
  value?: string
  onValueChange?: (value: string) => void
  /** Al llegar al final, las flechas regresan al inicio. */
  loop?: boolean
}

function Command({
  className,
  label,
  shouldFilter = true,
  filter,
  value,
  onValueChange,
  loop = false,
  onKeyDown,
  children,
  ...props
}: CommandProps) {
  const [store] = React.useState(() => new CommandStore())
  const listId = React.useId()
  const inputId = React.useId()

  store.filter = filter ?? defaultCommandFilter
  store.onSelectedChange = onValueChange

  React.useLayoutEffect(() => {
    store.shouldFilter = shouldFilter
    store.schedule()
  }, [store, shouldFilter, filter])

  // Resaltado controlado.
  React.useLayoutEffect(() => {
    if (value === undefined) return
    const item = [...store.items.values()].find((i) => i.value === value)
    if (item) store.select(item.id)
  }, [store, value])

  const ctx = React.useMemo(() => ({ store, listId, inputId, label }), [store, listId, inputId, label])

  return (
    <CommandContext.Provider value={ctx}>
      <div
        data-slot="command"
        className={cn(
          "flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground",
          className
        )}
        onKeyDown={(e) => {
          onKeyDown?.(e)
          if (e.defaultPrevented || e.nativeEvent.isComposing) return
          const ctrl = e.ctrlKey && !e.metaKey && !e.altKey
          if (e.key === "ArrowDown" || (ctrl && (e.key === "n" || e.key === "j"))) {
            e.preventDefault()
            if (e.metaKey) store.edge("last")
            else store.move(1, loop)
          } else if (e.key === "ArrowUp" || (ctrl && (e.key === "p" || e.key === "k"))) {
            e.preventDefault()
            if (e.metaKey) store.edge("first")
            else store.move(-1, loop)
          } else if (e.key === "Home" || e.key === "End") {
            e.preventDefault()
            store.edge(e.key === "Home" ? "first" : "last")
          } else if (e.key === "Enter") {
            e.preventDefault()
            store.trigger()
          }
        }}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  )
}

function CommandDialog({
  title,
  description,
  children,
  className,
  showCloseButton = false,
  commandProps,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
  /** Props para el <Command> interno (p. ej. filter, shouldFilter, loop). */
  commandProps?: CommandProps
  children: React.ReactNode
}) {
  const msg = useLocale()
  return (
    <Dialog {...props}>
      <DialogContent
        className={cn("top-1/3 translate-y-0 overflow-hidden rounded-xl! p-0", className)}
        showCloseButton={showCloseButton}
      >
        {/* El título vive dentro del popup para que el diálogo quede etiquetado. */}
        <DialogHeader className="sr-only">
          <DialogTitle>{title ?? msg.command.title}</DialogTitle>
          <DialogDescription>{description ?? msg.command.description}</DialogDescription>
        </DialogHeader>
        <Command {...commandProps}>{children}</Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  value,
  onValueChange,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value"> & {
  value?: string
  onValueChange?: (search: string) => void
}) {
  const { store, listId, inputId } = useCommand()
  const search = useCommandState((s) => s.search)
  const selectedId = useCommandState((s) => s.selectedId)

  // Búsqueda controlada.
  React.useLayoutEffect(() => {
    if (value !== undefined) store.setSearch(value)
  }, [store, value])

  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      <InputGroup className="flat h-8! rounded-lg! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!">
        <input
          id={inputId}
          data-slot="command-input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={selectedId ?? undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          value={value ?? search}
          onChange={(e) => {
            onChange?.(e)
            if (value === undefined) store.setSearch(e.target.value)
            onValueChange?.(e.target.value)
          }}
          className={cn(
            "w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

function CommandList({ className, children, ...props }: React.ComponentProps<"div">) {
  const { listId, label } = useCommand()
  const msg = useLocale()
  return (
    <div
      id={listId}
      role="listbox"
      aria-label={label ?? msg.command.listLabel}
      data-slot="command-list"
      className={cn(
        "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
        className
      )}
      {...props}
    >
      {/* Columna flex para que `order` reacomode según la relevancia. */}
      <div data-slot="command-list-items" className="flex flex-col">
        {children}
      </div>
    </div>
  )
}

function CommandEmpty({ className, ...props }: React.ComponentProps<"div">) {
  const empty = useCommandState((s) => s.visibleCount === 0)
  if (!empty) return null
  return (
    <div data-slot="command-empty" role="presentation" className={cn("py-6 text-center text-sm", className)} {...props} />
  )
}

function CommandGroup({
  className,
  heading,
  forceMount = false,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  heading?: React.ReactNode
  /** Mostrar el grupo aunque ningún elemento coincida. */
  forceMount?: boolean
}) {
  const { store } = useCommand()
  const id = React.useId()
  const headingId = React.useId()
  const ref = React.useRef<HTMLDivElement>(null)
  const visible = useCommandState((s) => s.visibleGroups.has(id))
  const order = useCommandState((s) => s.order.get(id))

  React.useLayoutEffect(() => {
    store.groups.set(id, { id, el: ref.current, forceMount })
    store.schedule()
    return () => {
      store.groups.delete(id)
      store.schedule()
    }
  }, [store, id, forceMount])

  return (
    <div
      ref={ref}
      data-slot="command-group"
      role="presentation"
      hidden={!visible}
      style={{ order }}
      className={cn(
        "overflow-hidden p-1 text-foreground **:data-[slot=command-group-heading]:px-2 **:data-[slot=command-group-heading]:py-1.5 **:data-[slot=command-group-heading]:text-xs **:data-[slot=command-group-heading]:font-medium **:data-[slot=command-group-heading]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {heading && (
        <div data-slot="command-group-heading" id={headingId} aria-hidden="true">
          {heading}
        </div>
      )}
      <div role="group" aria-labelledby={heading ? headingId : undefined} className="flex flex-col">
        <GroupContext.Provider value={id}>{children}</GroupContext.Provider>
      </div>
    </div>
  )
}

function CommandSeparator({
  className,
  alwaysRender = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** Mostrarlo también mientras se busca. */
  alwaysRender?: boolean
}) {
  const searching = useCommandState((s) => s.search.trim() !== "")
  if (searching && !alwaysRender) return null
  return <div data-slot="command-separator" role="separator" className={cn("-mx-1 h-px bg-border", className)} {...props} />
}

function CommandItem({
  className,
  children,
  value,
  keywords,
  onSelect,
  disabled = false,
  forceMount = false,
  onClick,
  onPointerMove,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  /** Valor para filtrar y para `onSelect`. Por defecto, el texto del elemento. */
  value?: string
  /** Términos extra que también coinciden al buscar. */
  keywords?: string[]
  onSelect?: (value: string) => void
  disabled?: boolean
  /** Mostrarlo aunque no coincida con la búsqueda. */
  forceMount?: boolean
}) {
  const { store } = useCommand()
  const groupId = React.useContext(GroupContext)
  const id = React.useId()
  const ref = React.useRef<HTMLDivElement>(null)
  const onSelectRef = React.useRef(onSelect)
  onSelectRef.current = onSelect
  const visible = useCommandState((s) => (s.scores.get(id) ?? 1) > 0)
  const selected = useCommandState((s) => s.selectedId === id)
  const order = useCommandState((s) => s.order.get(id))
  const keywordsKey = keywords?.join("\u0000") ?? ""

  React.useLayoutEffect(() => {
    store.items.set(id, {
      id,
      value: (value ?? ref.current?.textContent ?? "").trim(),
      keywords: keywordsKey ? keywordsKey.split("\u0000") : [],
      groupId,
      disabled,
      forceMount,
      el: ref.current,
      onSelect: onSelectRef,
    })
    store.schedule()
  }, [store, id, value, keywordsKey, groupId, disabled, forceMount])

  React.useLayoutEffect(
    () => () => {
      store.items.delete(id)
      store.schedule()
    },
    [store, id]
  )

  return (
    <div
      ref={ref}
      id={id}
      role="option"
      aria-selected={selected}
      aria-disabled={disabled || undefined}
      data-slot="command-item"
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
      hidden={!visible}
      style={{ order }}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!disabled && !selected) store.select(id)
      }}
      onClick={(e) => {
        onClick?.(e)
        if (!disabled) onSelect?.(store.items.get(id)?.value ?? value ?? "")
      }}
      className={cn(
        "group/command-item relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-selected:bg-muted data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-selected:*:[svg]:text-foreground",
        className
      )}
      {...props}
    >
      {children}
      <CheckIcon className="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
    </div>
  )
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-data-selected/command-item:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
