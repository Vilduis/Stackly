import Link from "next/link"
import { BookOpen, ExternalLink as ExternalIcon } from "lucide-react"

import { ExternalLink, quietLink } from "@/components/external-link"
import { LevelBadge, PricingBadge } from "@/components/tool-badges"
import { ToolMark } from "@/components/tool-mark"
import { getCategory } from "@/lib/categories"
import { toolHref } from "@/lib/links"
import type { Tool } from "@/lib/types"
import { cn } from "@/lib/utils"

export function ToolCard({
  tool,
  showCategory = false,
  titleAs: Title = "h3",
  comparing,
  onCompare,
}: {
  tool: Tool
  showCategory?: boolean
  titleAs?: "h2" | "h3"
  /** Si se pasa, la tarjeta muestra la casilla "Comparar". */
  comparing?: boolean
  onCompare?: () => void
}) {
  const category = showCategory ? getCategory(tool.category) : null
  const linkLayer = "relative z-10"

  return (
    <article className="surface surface-link flex h-full flex-col p-6">
      <div className="flex items-center gap-3.5">
        <ToolMark tool={tool} className="size-11" />
        <div className="min-w-0 flex-1">
          <Title className="truncate font-heading text-xl font-bold tracking-tight">
            <Link
              href={toolHref(tool.slug)}
              className="outline-none after:absolute after:inset-0 after:rounded-[inherit]"
            >
              {tool.name}
            </Link>
          </Title>
          {category ? (
            <p className="mt-0.5 label-mono text-muted-foreground">
              {category.name}
            </p>
          ) : null}
        </div>
      </div>

      <p className="mt-4 flex-1 text-sm text-pretty text-muted-foreground">
        {tool.tagline}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        <PricingBadge pricing={tool.pricing} />
        <LevelBadge level={tool.level} />
      </div>

      <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-xs">
        <ExternalLink href={tool.website} className={cn(quietLink, linkLayer)}>
          <ExternalIcon aria-hidden />
          Web
        </ExternalLink>
        {tool.docs ? (
          <ExternalLink href={tool.docs} className={cn(quietLink, linkLayer)}>
            <BookOpen aria-hidden />
            Docs
          </ExternalLink>
        ) : null}
        {onCompare ? (
          <label
            className={cn(
              linkLayer,
              "ml-auto inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md text-muted-foreground transition-colors select-none hover:text-foreground has-checked:text-lime has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
            )}
          >
            <input
              type="checkbox"
              checked={comparing ?? false}
              onChange={onCompare}
              aria-label={`Comparar ${tool.name}`}
              className="size-4 cursor-pointer accent-lime outline-none"
            />
            Comparar
          </label>
        ) : null}
      </div>
    </article>
  )
}
