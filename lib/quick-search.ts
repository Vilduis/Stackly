import { CATEGORIES, getCategory } from "@/lib/categories"
import { categoryHref, toolHref } from "@/lib/links"
import { normalize } from "@/lib/search"
import type { Tool } from "@/lib/types"

export type QuickSearchItem = {
  id: string
  title: string
  hint: string
  href: string
  /** Texto normalizado contra el que se busca (nombre, etiquetas, categoría). */
  haystack: string
  /** Solo herramientas: para pintar su logo. */
  slug?: string
}

/** Herramientas y categorías que puede sugerir el buscador del hero. */
export function buildQuickSearchItems(tools: Tool[]): QuickSearchItem[] {
  const toolItems = tools.map<QuickSearchItem>((tool) => {
    const category = getCategory(tool.category)?.name ?? ""

    return {
      id: `t-${tool.slug}`,
      title: tool.name,
      hint: category,
      href: toolHref(tool.slug),
      haystack: normalize([tool.name, category, ...tool.tags].join(" ")),
      slug: tool.slug,
    }
  })

  const categoryItems = CATEGORIES.map<QuickSearchItem>((category) => ({
    id: `c-${category.slug}`,
    title: category.name,
    hint: "Categoría",
    href: categoryHref(category.slug),
    haystack: normalize(category.name),
  }))

  return [...toolItems, ...categoryItems]
}

/** Prioriza coincidencias al inicio del nombre, luego dentro del nombre y por último en etiquetas. */
export function quickSearch(
  items: QuickSearchItem[],
  query: string,
  limit: number
): QuickSearchItem[] {
  const term = normalize(query)

  if (!term) {
    return []
  }

  return items
    .map((item) => {
      const title = normalize(item.title)
      const score = title.startsWith(term)
        ? 0
        : title.includes(term)
          ? 1
          : item.haystack.includes(term)
            ? 2
            : -1

      return { item, score }
    })
    .filter(({ score }) => score >= 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map(({ item }) => item)
}
