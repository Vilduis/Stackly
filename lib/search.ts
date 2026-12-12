import { CATEGORIES } from "@/lib/categories"
import { LEVEL_LABELS, PRICING_LABELS } from "@/lib/labels"
import type { CategorySlug, Level, Pricing, Tool } from "@/lib/types"

export type Filters = {
  query: string
  category: CategorySlug | "todas"
  level: Level | "todos"
  pricing: Pricing | "todos"
}

/** Estado completo del catálogo: lo que se comparte en la URL. */
export type CatalogState = Filters & {
  page: number
  compare: string[]
}

export const PAGE_SIZE = 12

/** Se comparan dos herramientas a la vez, como en la página Comparar. */
export const MAX_COMPARE = 2

const DIACRITICS = new RegExp(String.raw`[̀-ͯ]`, "g")

export function normalize(text: string): string {
  return text.normalize("NFD").replace(DIACRITICS, "").toLowerCase().trim()
}

/** Filtra por categoría, nivel y precio; el texto busca en nombre, frase, descripción y etiquetas. */
export function filterTools(tools: Tool[], filters: Filters): Tool[] {
  const terms = normalize(filters.query).split(/\s+/).filter(Boolean)

  return tools.filter((tool) => {
    if (filters.category !== "todas" && tool.category !== filters.category) {
      return false
    }

    if (filters.level !== "todos" && tool.level !== filters.level) {
      return false
    }

    if (filters.pricing !== "todos" && tool.pricing !== filters.pricing) {
      return false
    }

    if (terms.length === 0) {
      return true
    }

    const haystack = normalize(
      [tool.name, tool.tagline, tool.description, ...tool.tags].join(" ")
    )

    return terms.every((term) => haystack.includes(term))
  })
}

/** Filtros que el visitante puede quitar con "Limpiar" (la categoría se cambia en el menú). */
export function hasActiveFilters(filters: Filters): boolean {
  return (
    filters.query.trim() !== "" ||
    filters.level !== "todos" ||
    filters.pricing !== "todos"
  )
}

function pick<T extends string>(value: string | null, allowed: string[]) {
  return value !== null && allowed.includes(value) ? (value as T) : null
}

export function isCategorySlug(value: string | null): value is CategorySlug {
  return CATEGORIES.some((category) => category.slug === value)
}

/** Lee el estado de la URL. La categoría viene de la ruta (/catalogo/[categoria]). */
export function readCatalogState(
  get: (key: string) => string | null,
  category: CategorySlug | null
): CatalogState {
  const page = Number.parseInt(get("pagina") ?? "", 10)

  return {
    query: get("q") ?? "",
    category: category ?? "todas",
    level: pick<Level>(get("nivel"), Object.keys(LEVEL_LABELS)) ?? "todos",
    pricing:
      pick<Pricing>(get("precio"), Object.keys(PRICING_LABELS)) ?? "todos",
    page: Number.isInteger(page) && page > 1 ? page : 1,
    compare: (get("comparar") ?? "")
      .split(",")
      .filter(Boolean)
      .slice(0, MAX_COMPARE),
  }
}

/** Escribe el estado como URL: la categoría en la ruta, el resto en la query. */
export function catalogUrl(state: Partial<CatalogState>): string {
  const params = new URLSearchParams()
  const query = state.query?.trim()

  if (query) {
    params.set("q", query)
  }

  if (state.level && state.level !== "todos") {
    params.set("nivel", state.level)
  }

  if (state.pricing && state.pricing !== "todos") {
    params.set("precio", state.pricing)
  }

  if (state.page && state.page > 1) {
    params.set("pagina", String(state.page))
  }

  if (state.compare?.length) {
    params.set("comparar", state.compare.join(","))
  }

  const path =
    state.category && state.category !== "todas"
      ? `/catalogo/${state.category}`
      : "/catalogo"
  const search = params.toString()

  // Las comas de "comparar" se leen mejor sin escapar.
  return search ? `${path}?${search.replaceAll("%2C", ",")}` : path
}
