import { useMemo, useState, type ReactNode } from "react"
import { ChevronDownIcon as ChevronDown, ChevronLeftIcon as ChevronLeft, ChevronRightIcon as ChevronRight, ChevronsUpDownIcon as ChevronsUpDown, ChevronUpIcon as ChevronUp, Columns3Icon as Columns3, FilterIcon as Filter, MoreHorizontalIcon as MoreHorizontal, SearchIcon as Search } from "../icons"

import { tableStorageKey } from "../lib/table-storage"
import { cn } from "../lib/cn"
import { usePersistentState } from "../hooks/use-persistent-state"
import { DateFilter } from "./date-filter"
import { usePeriodItems } from "./period-filter"
import { Sparkline } from "./sparkline"
import { Button } from "../components/button"
import { Card } from "../components/card"
import { Checkbox } from "../components/checkbox"
import type { DateRangeValue } from "../components/date-range-picker"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../components/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "../components/empty"
import { Input } from "../components/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../components/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../components/tooltip"
import { useLocale } from "../lib/locale"

export type DataTableMetric = {
  label: string
  value: string
  spark: number[]
}

export type DataColumn<T> = {
  key: string
  label: string
  headClass?: string
  cellClass?: string
  cell: (row: T) => ReactNode
  /** Makes the column header clickable to sort; returns the value to sort by. */
  sort?: (row: T) => string | number | null
}

export type SortState = { key: string; dir: "asc" | "desc" }

// Sort key used for the fixed primary column.
const PRIMARY_SORT_KEY = "__primary__"

// Compare two sort values: nulls last; numbers numerically; strings with the
// active locale and natural numbering (so "2\"" sorts before "10\"").
function compareValues(a: string | number | null, b: string | number | null, code: string) {
  if (a == null && b == null) return 0
  if (a == null) return 1
  if (b == null) return -1
  if (typeof a === "number" && typeof b === "number") return a - b
  return String(a).localeCompare(String(b), code, { numeric: true })
}

type DataTableShellProps<T> = {
  /** Franja de métricas del periodo */
  metrics: DataTableMetric[]
  /** Opciones del filtro de periodo (clave → etiqueta); va en la barra de la
   *  tabla, a la izquierda del botón de columnas */
  periodItems?: Record<string, string>
  /** Periodo inicial (clave de periodItems). Por defecto, sin filtro. */
  defaultPeriod?: string | null
  /** Periodo controlado (opcional): si se pasa, la página maneja el estado.
   *  null = sin filtro de fecha; CUSTOM_PERIOD = rango del calendario. */
  period?: string | null
  /** Notifica el cambio de periodo (para filtrar los datos desde la página). */
  onPeriodChange?: (period: string | null) => void
  /** Rango personalizado (controlado). Pasar `onCustomRangeChange` habilita
   *  el calendario dentro del filtro de fecha. */
  customRange?: DateRangeValue
  onCustomRangeChange?: (range: DateRangeValue) => void
  /** Oculta el filtro de periodo (p. ej. catálogos sin dimensión temporal) */
  hidePeriodFilter?: boolean
  /** Opciones del select de estado (clave → etiqueta); la primera es el default */
  filterItems: Record<string, string>
  /** Agrupa las opciones del select bajo un título (p. ej. "Estatus",
   *  "Origen"). Las claves que no estén en ningún grupo van primero, sueltas. */
  filterGroups?: { label: string; keys: string[] }[]
  matchesFilter: (row: T, filter: string) => boolean
  matchesSearch: (row: T, query: string) => boolean
  searchPlaceholder?: string
  /** Columna fija (sticky) junto al checkbox */
  primaryHeader: string
  primaryHeadClass?: string
  primaryCell: (row: T) => ReactNode
  /** Makes the primary column sortable; returns the value to sort by. */
  primarySort?: (row: T) => string | number | null
  /** Initial sort; defaults to the primary column ascending when sortable. */
  defaultSort?: SortState
  /** Columnas configurables (mostrar/ocultar) */
  columns: DataColumn<T>[]
  rows: T[]
  getRowId: (row: T) => string
  isRowCancelled?: (row: T) => boolean
  onRowClick?: (row: T) => void
  /** Items del menú de acciones por fila (dentro de un DropdownMenuContent) */
  rowActions?: (row: T) => ReactNode
  /** Nombre plural de la entidad para el contador del pie */
  entityPlural: string
  /** Identificador de la tabla para recordar sus filtros en localStorage.
   *  Por defecto usa `entityPlural` (único por página). */
  storageKey?: string
  /** Render de card para móvil (debajo de md). Si se pasa, en móvil se muestran
   *  cards en lugar de la tabla; al tocar una se dispara onRowClick (ver detalle). */
  mobileCard?: (row: T) => ReactNode
  /** Rejilla de cards en móvil (p. ej. "grid grid-cols-2"). Sin esto, las
   *  filas van en lista, pegadas y separadas por una línea. */
  mobileCardClassName?: string
}

const PAGE_SIZES: Record<string, string> = {
  "10": "10",
  "25": "25",
  "50": "50",
  "100": "100",
}

// Receta Table reutilizable (patrón Orders): métricas con sparkline, filtro
// integrado con buscador y selector de columnas, selección, sticky y
// paginación con filas por página. Ver docs/PAGES.md.
export function DataTableShell<T>({
  metrics,
  periodItems: periodItemsProp,
  defaultPeriod,
  period: controlledPeriod,
  onPeriodChange,
  customRange,
  onCustomRangeChange,
  hidePeriodFilter = false,
  filterItems,
  filterGroups,
  matchesFilter,
  matchesSearch,
  searchPlaceholder,
  primaryHeader,
  primaryHeadClass = "min-w-32",
  primaryCell,
  primarySort,
  defaultSort,
  columns,
  rows,
  getRowId,
  isRowCancelled,
  onRowClick,
  rowActions,
  entityPlural,
  storageKey = entityPlural,
  mobileCard,
  mobileCardClassName,
}: DataTableShellProps<T>) {
  const msg = useLocale()
  const localizedPeriods = usePeriodItems()
  const periodItems = periodItemsProp ?? localizedPeriods
  const filterKeys = Object.keys(filterItems)
  // Opciones del select: sueltas primero y luego cada grupo con su título.
  const groupedKeys = new Set(filterGroups?.flatMap((group) => group.keys))
  const filterSections = [
    { label: null, keys: filterKeys.filter((key) => !groupedKeys.has(key)) },
    ...(filterGroups ?? []),
  ].filter((section) => section.keys.length > 0)
  // El filtro de estado y el de fecha se recuerdan por tabla (localStorage):
  // al volver a la página siguen como se dejaron.
  const [filter, setFilter] = usePersistentState<string>(
    tableStorageKey(storageKey, "filter"),
    filterKeys[0] ?? "todos",
    (value): value is string => typeof value === "string" && Object.hasOwn(filterItems, value)
  )
  // Periodo: controlado por la página si llega `period`, si no interno.
  const [periodState, setPeriodState] = usePersistentState<string | null>(
    tableStorageKey(storageKey, "period"),
    defaultPeriod ?? null,
    (value): value is string | null =>
      value === null || (typeof value === "string" && Object.hasOwn(periodItems, value))
  )
  const period = controlledPeriod !== undefined ? controlledPeriod : periodState
  const setPeriod = (value: string | null) => {
    if (controlledPeriod === undefined) setPeriodState(value)
    onPeriodChange?.(value)
  }
  const [sort, setSort] = useState<SortState | null>(
    defaultSort ?? (primarySort ? { key: PRIMARY_SORT_KEY, dir: "asc" } : null)
  )
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set())

  const visibleColumns = columns.filter((col) => !hiddenColumns.has(col.key))

  const toggleColumn = (key: string) => {
    const next = new Set(hiddenColumns)
    next.has(key) ? next.delete(key) : next.add(key)
    setHiddenColumns(next)
  }

  const filtered = useMemo(
    () =>
      rows.filter(
        (row) => matchesFilter(row, filter) && matchesSearch(row, search)
      ),
    [rows, filter, search, matchesFilter, matchesSearch]
  )

  const sorted = useMemo(() => {
    if (!sort) return filtered
    const accessor =
      sort.key === PRIMARY_SORT_KEY
        ? primarySort
        : columns.find((col) => col.key === sort.key)?.sort
    if (!accessor) return filtered
    const dir = sort.dir === "asc" ? 1 : -1
    return [...filtered].sort((a, b) => {
      const va = accessor(a)
      const vb = accessor(b)
      // Empty values always sort last, regardless of direction.
      if (va == null && vb == null) return 0
      if (va == null) return 1
      if (vb == null) return -1
      return dir * compareValues(va, vb, msg.code)
    })
  }, [filtered, sort, columns, primarySort])

  // Clicking a header toggles asc/desc (switching column starts ascending).
  const toggleSort = (key: string) =>
    setSort((prev) =>
      prev && prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    )

  const sortIcon = (key: string) => {
    if (!sort || sort.key !== key)
      return <ChevronsUpDown className="size-3.5 opacity-40" />
    return sort.dir === "asc" ? (
      <ChevronUp className="size-3.5" />
    ) : (
      <ChevronDown className="size-3.5" />
    )
  }

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const pageRows = sorted.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const allPageSelected =
    pageRows.length > 0 && pageRows.every((row) => selected.has(getRowId(row)))

  const toggleAll = () => {
    const next = new Set(selected)
    if (allPageSelected) {
      pageRows.forEach((row) => next.delete(getRowId(row)))
    } else {
      pageRows.forEach((row) => next.add(getRowId(row)))
    }
    setSelected(next)
  }

  const toggleRow = (id: string) => {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelected(next)
  }

  const colSpan = visibleColumns.length + 2 + (rowActions ? 1 : 0)

  return (
    // Columna propia con gap: métricas y tabla no dependen de que la página
    // ponga el espacio. flex-1 + min-h-0 para que la tabla siga llenando el
    // alto disponible cuando la página es una columna flex.
    <div data-slot="data-table-shell" className="flex min-h-0 flex-col gap-4 md:flex-1">
      {/* Métricas del periodo: card segmentada con chip, label punteado y spark.
          En móvil la franja se desplaza horizontalmente (tiles con ancho mínimo). */}
      {metrics.length > 0 && (
      <Card className="flex-row items-stretch gap-0 overflow-x-auto py-0">
        {metrics.map((metric, index) => (
          <div
            key={metric.label}
            className={cn(
              "flex min-w-36 flex-1 items-center justify-between gap-3 px-4 py-3",
              index > 0 && "border-l"
            )}
          >
            <div className="min-w-0 space-y-1">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <p className="truncate text-sm font-medium underline decoration-muted-foreground/40 decoration-dotted underline-offset-4" />
                  }
                >
                  {metric.label}
                </TooltipTrigger>
                <TooltipContent>{metric.label}</TooltipContent>
              </Tooltip>
              <p className="text-sm font-medium tabular-nums">{metric.value}</p>
            </div>
            <Sparkline data={metric.spark} interactive className="hidden xl:block" />
          </div>
        ))}
      </Card>
      )}

      {/* Card única: filtro integrado + tabla; la paginación queda visible.
          En móvil la card no recorta (overflow-visible) para que la barra de
          filtro/buscador pueda quedarse sticky al hacer scroll de la página. */}
      <Card className="gap-0 overflow-visible py-0 md:min-h-0 md:flex-1 md:overflow-hidden md:!shrink">
        {/* Header de la tabla: filtro + buscador. Sticky con borde inferior. */}
        <div className="sticky top-(--app-top) z-20 flex shrink-0 items-stretch rounded-t-xl border-b bg-card">
          <div className="flex items-center border-r px-1.5">
            <Select
              items={filterItems}
              value={filter}
              onValueChange={(value) => {
                setFilter(value ?? filterKeys[0])
                setPage(1)
              }}
            >
              <SelectTrigger
                aria-label={msg.dataTable.filter}
                className="flat relative h-11 w-auto gap-0 border-0 bg-transparent px-2.5 shadow-none focus-visible:ring-0 [&>svg:last-child]:hidden dark:bg-transparent"
              >
                {/* Sin filtro, solo el ícono. */}
                <Filter
                  className={cn(
                    "size-4",
                    filter !== filterKeys[0] ? "text-primary" : "text-muted-foreground"
                  )}
                />
                {/* Con filtro activo se dice cuál: así no hay filas "perdidas"
                    por un filtro que quedó puesto. */}
                {filter !== filterKeys[0] && (
                  <span className="ml-1.5 max-w-32 truncate text-sm text-foreground">
                    {filterItems[filter]}
                  </span>
                )}
              </SelectTrigger>
              <SelectContent>
                {filterSections.map((section) => (
                  <SelectGroup key={section.label ?? "base"}>
                    {section.label && <SelectLabel>{section.label}</SelectLabel>}
                    {section.keys.map((key) => (
                      <SelectItem key={key} value={key}>
                        {filterItems[key]}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <Input
              placeholder={searchPlaceholder ?? msg.dataTable.search}
              className="flat h-11 flex-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setPage(1)
              }}
            />
          </div>
          {/* Filtro por fecha: ícono de calendario (con punto si hay filtro)
              en la barra de la tabla, justo a la izquierda del botón de
              columnas. */}
          {!hidePeriodFilter && (
            <div className="flex shrink-0 items-center border-l px-1.5">
              <DateFilter
                items={periodItems}
                period={period}
                onPeriodChange={setPeriod}
                range={customRange}
                onRangeChange={onCustomRangeChange}
              />
            </div>
          )}
          <div
            className={cn(
              "items-center border-l px-1.5",
              mobileCard ? "hidden md:flex" : "flex"
            )}
          >
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={msg.dataTable.configureColumns}
                  />
                }
              >
                <Columns3 />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{msg.dataTable.columns}</DropdownMenuLabel>
                  {columns.map((col) => (
                    <DropdownMenuCheckboxItem
                      key={col.key}
                      checked={!hiddenColumns.has(col.key)}
                      onCheckedChange={() => toggleColumn(col.key)}
                      closeOnClick={false}
                    >
                      {col.label}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Móvil: en lugar de la tabla, una lista de filas pegadas con una
            línea entre ellas (o una rejilla de cards si la página la pide).
            Toca una para ver el detalle. */}
        {mobileCard && (
          <div
            className={cn(
              "md:hidden",
              mobileCardClassName
                ? cn("overflow-hidden pt-px pl-px", mobileCardClassName)
                : "flex flex-col divide-y bg-card"
            )}
          >
            {pageRows.length === 0 ? (
              <div className="col-span-full">
                <Empty>
                  <EmptyHeader>
                    <EmptyTitle>{msg.dataTable.noResults}</EmptyTitle>
                    <EmptyDescription>
                      {msg.dataTable.noMatches(entityPlural)}
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </div>
            ) : (
              pageRows.map((row) => {
                const id = getRowId(row)
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    data-cancelled={isRowCancelled?.(row) ? "" : undefined}
                    className={cn(
                      "block overflow-hidden text-left transition-colors active:bg-accent/40 data-cancelled:opacity-60",
                      mobileCardClassName
                        ? "relative -mt-px -ml-px border bg-card hover:z-10 hover:border-primary/50"
                        : "px-1"
                    )}
                  >
                    {mobileCard(row)}
                  </button>
                )
              })
            )}
          </div>
        )}

        {/* Desktop: tabla (contents = no altera el layout; se oculta en móvil). */}
        <div className={mobileCard ? "hidden md:contents" : "contents"}>
        <Table className="data-table table-sticky-header table-sticky-col">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">
                <Checkbox
                  checked={allPageSelected}
                  onCheckedChange={toggleAll}
                  aria-label={msg.dataTable.selectAll}
                />
              </TableHead>
              <TableHead className={primaryHeadClass}>
                {primarySort ? (
                  <button
                    type="button"
                    onClick={() => toggleSort(PRIMARY_SORT_KEY)}
                    className="inline-flex cursor-pointer items-center gap-1 hover:text-foreground"
                  >
                    {primaryHeader}
                    {sortIcon(PRIMARY_SORT_KEY)}
                  </button>
                ) : (
                  primaryHeader
                )}
              </TableHead>
              {visibleColumns.map((col) => (
                <TableHead key={col.key} className={col.headClass}>
                  {col.sort ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex cursor-pointer items-center gap-1 hover:text-foreground"
                    >
                      {col.label}
                      {sortIcon(col.key)}
                    </button>
                  ) : (
                    col.label
                  )}
                </TableHead>
              ))}
              {rowActions && <TableHead className="w-10" />}
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={colSpan}>
                  <Empty>
                    <EmptyHeader>
                      <EmptyTitle>{msg.dataTable.noResults}</EmptyTitle>
                      <EmptyDescription>
                        {msg.dataTable.noMatches(entityPlural)}
                        Intenta con otros filtros.
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((row) => {
                const id = getRowId(row)
                return (
                  <TableRow
                    key={id}
                    className={onRowClick ? "cursor-pointer" : undefined}
                    data-state={selected.has(id) ? "selected" : undefined}
                    data-cancelled={isRowCancelled?.(row) ? "" : undefined}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                  >
                    <TableCell
                      className="pl-4"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Checkbox
                        checked={selected.has(id)}
                        onCheckedChange={() => toggleRow(id)}
                        aria-label={msg.dataTable.selectRow(id)}
                      />
                    </TableCell>
                    <TableCell>{primaryCell(row)}</TableCell>
                    {visibleColumns.map((col) => (
                      <TableCell key={col.key} className={col.cellClass}>
                        {col.cell(row)}
                      </TableCell>
                    ))}
                    {rowActions && (
                      <TableCell onClick={(event) => event.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={msg.dataTable.rowActions}
                              />
                            }
                          >
                            <MoreHorizontal />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-fit">
                            {rowActions(row)}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    )}
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
        </div>

        {/* Pie dentro de la card: fila con el fondo del encabezado — resumen
            de selección + filas por página + paginación con chevrons */}
        <div className="flex shrink-0 items-center justify-between gap-4 rounded-b-xl border-t bg-table-header px-4 py-2.5 text-sm text-muted-foreground">
          <span className="truncate">
            <span className="md:hidden">
              {msg.dataTable.count(filtered.length, entityPlural)}
            </span>
            <span className="hidden md:inline">
              {msg.dataTable.selected(selected.size, filtered.length, entityPlural)}
            </span>
          </span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline">{msg.dataTable.rowsPerPage}</span>
              <Select
                items={PAGE_SIZES}
                value={String(pageSize)}
                onValueChange={(value) => {
                  setPageSize(Number(value ?? 25))
                  setPage(1)
                }}
              >
                <SelectTrigger size="sm" className="w-auto gap-1 bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {Object.keys(PAGE_SIZES).map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <span className="hidden whitespace-nowrap sm:inline">
              {msg.dataTable.pageOf(currentPage, totalPages)}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon-sm"
                aria-label={msg.common.previousPage}
                className="bg-card"
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                aria-label={msg.common.nextPage}
                className="bg-card"
                disabled={currentPage === totalPages}
                onClick={() => setPage(currentPage + 1)}
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
