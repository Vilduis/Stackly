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
}: {
  tool: Tool
  showCategory?: boolean
  titleAs?: "h2" | "h3"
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
      </div>
    </article>
  )
}
