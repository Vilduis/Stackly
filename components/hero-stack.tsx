import Link from "next/link"

import { ToolMark } from "@/components/tool-mark"
import { getCategory } from "@/lib/categories"
import { countLabel } from "@/lib/format"
import { categoryHref, toolHref } from "@/lib/links"
import type { Tool } from "@/lib/types"

/**
 * Capas de una web, de la que ve el visitante a la que la sostiene.
 * Cada capa es una categoría del catálogo con tres de sus herramientas,
 * en las esquinas que quedan a la vista (la de atrás la tapa la capa superior).
 */
const LAYERS = [
  { category: "frontend", slugs: ["react", "nextjs", "vue"] },
  { category: "estilos", slugs: ["tailwindcss", "sass", "bootstrap"] },
  { category: "bases-de-datos", slugs: ["supabase", "neon", "firebase"] },
  { category: "deploy", slugs: ["vercel", "netlify", "cloudflare-workers"] },
]

/** Vista explotada del stack: capas isométricas con una línea guía hacia su categoría. */
export function HeroStack({
  tools,
  counts,
}: {
  tools: Tool[]
  counts: Record<string, number>
}) {
  const bySlug = new Map(tools.map((tool) => [tool.slug, tool]))

  return (
    <ul aria-label="Las capas de una web" className="hero-stack">
      {LAYERS.map((layer, index) => {
        const category = getCategory(layer.category)

        if (!category) {
          return null
        }

        return (
          <li
            key={layer.category}
            className="hero-stack-layer"
            style={{ "--i": index } as React.CSSProperties}
          >
            <ul aria-label={category.name} className="hero-stack-slab">
              {layer.slugs.map((slug) => {
                const tool = bySlug.get(slug)

                return tool ? (
                  <li key={slug} className="hero-stack-cell">
                    <Link href={toolHref(slug)} className="hero-stack-tool">
                      <ToolMark tool={tool} className="size-full rounded-xl" />
                      <span className="hero-stack-name">{tool.name}</span>
                    </Link>
                  </li>
                ) : null
              })}
            </ul>

            <Link
              href={categoryHref(category.slug)}
              className="hero-stack-callout"
            >
              <span className="block font-heading text-base font-bold tracking-tight">
                {category.name}
              </span>
              <span className="mt-0.5 block font-mono text-xs text-muted-foreground tabular-nums">
                {countLabel(counts[category.slug] ?? 0, "herramienta")}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
