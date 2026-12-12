import { CATEGORIES, getCategory } from "@/lib/categories"
import { countLabel } from "@/lib/format"
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og"
import { getToolsByCategory } from "@/lib/tools"

export const alt = "Categoría de herramientas en Stackly"
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ categoria: category.slug }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ categoria: string }>
}) {
  const { categoria } = await params
  const category = getCategory(categoria)
  const tools = category ? await getToolsByCategory(category.slug) : []

  return ogImage({
    label: "Categoría",
    title: category?.name ?? "Categorías",
    subtitle:
      category?.description ?? "Catálogo de herramientas para crear tu web",
    footer: `${countLabel(tools.length, "herramienta")} · de principiante a avanzado`,
  })
}
