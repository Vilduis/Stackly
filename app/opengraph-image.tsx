import { CATEGORIES } from "@/lib/categories"
import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og"
import { getTools } from "@/lib/tools"

export const alt = "Stackly, catálogo de herramientas para crear tu web"
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image() {
  const tools = await getTools()

  return ogImage({
    label: "Catálogo de herramientas",
    title: "Elige las herramientas de tu próxima web.",
    titleSize: 84,
    subtitle: "Dinos qué vas a construir y te proponemos un stack completo.",
    footer: `${tools.length} herramientas · ${CATEGORIES.length} categorías · solo enlaces oficiales`,
  })
}
