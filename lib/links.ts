import { catalogUrl } from "@/lib/search"
import type { CategorySlug } from "@/lib/types"

export const toolHref = (slug: string) => `/t/${slug}`

export const categoryHref = (slug: CategorySlug) =>
  catalogUrl({ category: slug })

export const catalogHref = (query?: string) => catalogUrl({ query })

export const compareHref = (a?: string, b?: string) =>
  a && b
    ? `/comparar?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`
    : "/comparar"

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: compareHref(), label: "Comparar" },
] as const
