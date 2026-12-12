export const toolHref = (slug: string) => `/t/${slug}`

export const categoryHref = (slug: string) => `/c/${slug}`

export const compareHref = (a?: string, b?: string) =>
  a && b
    ? `/comparar?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`
    : "/comparar"

export const searchHref = (query?: string) => {
  const term = query?.trim()

  return term ? `/buscar?q=${encodeURIComponent(term)}` : "/buscar"
}

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/#categorias", label: "Categorías" },
  { href: compareHref(), label: "Comparar" },
] as const
