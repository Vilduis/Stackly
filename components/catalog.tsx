"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Search, X } from "lucide-react"

import { CatalogDrawer } from "@/components/catalog-drawer"
import { CatalogNav } from "@/components/catalog-nav"
import { CompareBar } from "@/components/compare-bar"
import { FilterSelect } from "@/components/filter-select"
import { ToolCard } from "@/components/tool-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { getCategory } from "@/lib/categories"
import { countLabel } from "@/lib/format"
import { LEVEL_LABELS, PRICING_LABELS } from "@/lib/labels"
import {
  catalogUrl,
  filterTools,
  hasActiveFilters,
  isCategorySlug,
  MAX_COMPARE,
  PAGE_SIZE,
  readCatalogState,
  type CatalogState,
  type Filters,
} from "@/lib/search"
import { SITE_NAME } from "@/lib/metadata"
import type { Tool } from "@/lib/types"

const LEVEL_ITEMS: Record<Filters["level"], string> = {
  todos: "Todos los niveles",
  ...LEVEL_LABELS,
}

const PRICING_ITEMS: Record<Filters["pricing"], string> = {
  todos: "Todos los precios",
  ...PRICING_LABELS,
}

/** Páginas a cada lado de la actual antes de resumir con "…". */
const PAGE_WINDOW = 1

/** Lee el estado desde la barra de direcciones (al volver atrás o adelante). */
function readLocation(): CatalogState {
  const segment = window.location.pathname.split("/")[2] ?? null
  const params = new URLSearchParams(window.location.search)

  return readCatalogState(
    (key) => params.get(key),
    isCategorySlug(segment) ? segment : null
  )
}

/** Catálogo completo: menú de categorías, buscador, filtros, resultados y comparar. */
export function Catalog({
  tools,
  initial,
}: {
  tools: Tool[]
  initial: CatalogState
}) {
  const [state, setState] = useState(initial)
  const resultsRef = useRef<HTMLDivElement>(null)

  const counts = useMemo(() => {
    const byCategory: Record<string, number> = {}

    for (const tool of tools) {
      byCategory[tool.category] = (byCategory[tool.category] ?? 0) + 1
    }

    return byCategory
  }, [tools])

  const results = useMemo(() => filterTools(tools, state), [tools, state])
  const pageCount = Math.max(Math.ceil(results.length / PAGE_SIZE), 1)
  const page = Math.min(state.page, pageCount)
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const category =
    state.category === "todas" ? null : getCategory(state.category)
  const searching = state.query.trim() !== ""
  // Con categoría activa, cuántas habría en todo el catálogo con la misma búsqueda.
  const everywhere =
    category && searching
      ? filterTools(tools, { ...state, category: "todas" }).length
      : null
  const selected = state.compare
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter((tool): tool is Tool => tool !== undefined)

  useEffect(() => {
    function onPopState() {
      setState(readLocation())
    }

    window.addEventListener("popstate", onPopState)

    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  useEffect(() => {
    document.title = `${category?.name ?? "Catálogo"} — ${SITE_NAME}`
  }, [category])

  function commit(next: CatalogState, mode: "push" | "replace") {
    setState(next)

    const url = catalogUrl(next)

    if (url !== `${window.location.pathname}${window.location.search}`) {
      window.history[mode === "push" ? "pushState" : "replaceState"](
        null,
        "",
        url
      )
    }
  }

  function scrollToResults() {
    const grid = resultsRef.current

    if (!grid) {
      return
    }

    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches

    grid.focus({ preventScroll: true })
    grid.scrollIntoView({
      behavior: smooth ? "smooth" : "auto",
      block: "start",
    })
  }

  function update(patch: Partial<Filters>) {
    commit({ ...state, ...patch, page: 1 }, "replace")
  }

  function selectCategory(target: CatalogState["category"]) {
    commit({ ...state, category: target, page: 1 }, "push")
    window.scrollTo({ top: 0 })
  }

  function goToPage(next: number) {
    commit({ ...state, page: next }, "push")
    scrollToResults()
  }

  function toggleCompare(slug: string) {
    const compare = state.compare.includes(slug)
      ? state.compare.filter((item) => item !== slug)
      : [...state.compare, slug].slice(-MAX_COMPARE)

    commit({ ...state, compare }, "replace")
  }

  function clearFilters() {
    update({ query: "", level: "todos", pricing: "todos" })
  }

  const hrefFor = (target: CatalogState["category"]) =>
    catalogUrl({ ...state, category: target, page: 1 })

  const nav = (
    <CatalogNav
      active={state.category}
      counts={counts}
      total={tools.length}
      hrefFor={hrefFor}
      onSelect={selectCategory}
    />
  )

  const searchField = (id: string) => (
    <SearchField
      id={id}
      value={state.query}
      placeholder={
        category ? `Buscar en ${category.name}…` : "Buscar herramientas…"
      }
      onChange={(query) => update({ query })}
    />
  )

  return (
    <div className="container-page pt-10 sm:pt-14 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 xl:gap-14">
      <aside className="max-lg:hidden">
        <nav
          aria-label="Catálogo"
          className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100svh-var(--header-height)-3rem)] overflow-y-auto pr-1 pb-6"
        >
          {searchField("buscar-catalogo")}
          <div className="mt-6">{nav}</div>
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="max-w-3xl">
          <h1 className="font-heading text-title font-bold">
            {category?.name ?? "Todo el catálogo"}
          </h1>
          <p className="mt-3 text-base text-pretty text-muted-foreground sm:text-lg">
            {category?.description ??
              `Las ${tools.length} herramientas, de principiante a avanzado.`}
          </p>
          {everywhere !== null ? (
            <a
              href={hrefFor("todas")}
              onClick={(event) => {
                event.preventDefault()
                selectCategory("todas")
              }}
              className="mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-lime underline-offset-4 hover:underline"
            >
              Buscar en todo el catálogo ({everywhere})
            </a>
          ) : null}
        </header>

        <div className="mt-7 grid gap-3 lg:hidden">
          {searchField("buscar-catalogo-movil")}
          <CatalogDrawer current={category?.name ?? "Todo el catálogo"}>
            {nav}
          </CatalogDrawer>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8">
          <p
            role="status"
            aria-live="polite"
            className="mr-auto font-mono text-xs text-muted-foreground tabular-nums"
          >
            {countLabel(results.length, "herramienta")}
            {pageCount > 1 ? ` · página ${page} de ${pageCount}` : null}
          </p>
          {hasActiveFilters(state) ? (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X aria-hidden />
              Limpiar filtros
            </Button>
          ) : null}
          <FilterSelect
            label="Nivel"
            items={LEVEL_ITEMS}
            value={state.level}
            onChange={(level) => update({ level })}
            className="h-10! w-[calc(50%-0.375rem)] rounded-lg sm:w-44"
          />
          <FilterSelect
            label="Precio"
            items={PRICING_ITEMS}
            value={state.pricing}
            onChange={(pricing) => update({ pricing })}
            className="h-10! w-[calc(50%-0.375rem)] rounded-lg sm:w-40"
          />
        </div>

        {results.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-input px-6 py-10 text-center">
            <p className="font-heading text-lg font-bold">No hay resultados.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Prueba otro término o amplía la búsqueda.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {hasActiveFilters(state) ? (
                <Button variant="outline" onClick={clearFilters}>
                  Limpiar filtros
                </Button>
              ) : null}
              {category ? (
                <Button onClick={() => selectCategory("todas")}>
                  Buscar en todo el catálogo
                </Button>
              ) : null}
            </div>
          </div>
        ) : (
          <div
            ref={resultsRef}
            tabIndex={-1}
            aria-label="Resultados"
            className="mt-4 grid scroll-mt-28 gap-3 outline-none sm:grid-cols-2 lg:gap-4 xl:grid-cols-3"
          >
            {visible.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                showCategory={!category}
                titleAs="h2"
                comparing={state.compare.includes(tool.slug)}
                onCompare={() => toggleCompare(tool.slug)}
              />
            ))}
          </div>
        )}

        {pageCount > 1 ? (
          <Pagination className="mt-10">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  disabled={page === 1}
                  onClick={() => goToPage(page - 1)}
                />
              </PaginationItem>
              {pageItems(page, pageCount).map((item, index) =>
                item === null ? (
                  <PaginationItem key={`hueco-${index}`}>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem key={item}>
                    <PaginationLink
                      isActive={item === page}
                      aria-label={`Ir a la página ${item}`}
                      onClick={() => goToPage(item)}
                    >
                      {item}
                    </PaginationLink>
                  </PaginationItem>
                )
              )}
              <PaginationItem>
                <PaginationNext
                  disabled={page === pageCount}
                  onClick={() => goToPage(page + 1)}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        ) : null}

        <CompareBar
          selected={selected}
          onClear={() => commit({ ...state, compare: [] }, "replace")}
        />
      </div>
    </div>
  )
}

function SearchField({
  id,
  value,
  placeholder,
  onChange,
}: {
  id: string
  value: string
  placeholder: string
  onChange: (value: string) => void
}) {
  return (
    <div className="relative" role="search">
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Buscar herramientas"
        autoComplete="off"
        spellCheck={false}
        className="h-11 pl-10"
      />
    </div>
  )
}

function pageItems(current: number, total: number): (number | null)[] {
  const items: (number | null)[] = []
  let previous = 0

  for (let page = 1; page <= total; page++) {
    const isEdge = page === 1 || page === total
    const isNear = Math.abs(page - current) <= PAGE_WINDOW

    if (!isEdge && !isNear) {
      continue
    }

    if (previous && page - previous > 1) {
      items.push(null)
    }

    items.push(page)
    previous = page
  }

  return items
}
