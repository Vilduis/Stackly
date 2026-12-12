import { getCategory } from "@/lib/categories"
import { LEVEL_LABELS, PRICING_LABELS } from "@/lib/labels"
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og"
import { getTool, getTools } from "@/lib/tools"

export const alt = "Ficha de herramienta en Stackly"
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export async function generateStaticParams() {
  const tools = await getTools()

  return tools.map((tool) => ({ slug: tool.slug }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tool = await getTool(slug)
  const category = tool ? getCategory(tool.category) : null

  return ogImage({
    label: category?.name ?? "Herramienta",
    title: tool?.name ?? "Stackly",
    subtitle: tool?.tagline ?? "Catálogo de herramientas para crear tu web",
    footer: tool
      ? `${PRICING_LABELS[tool.pricing]} · nivel ${LEVEL_LABELS[tool.level].toLowerCase()}`
      : "Stackly",
  })
}
