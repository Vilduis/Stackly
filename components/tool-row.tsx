import Link from "next/link"
import { Check, Columns2 } from "lucide-react"

import { LevelBadge, PricingBadge } from "@/components/tool-badges"
import { ToolMark } from "@/components/tool-mark"
import { Chip } from "@/components/ui/chip"
import { toolHref } from "@/lib/links"
import type { Tool } from "@/lib/types"

/** Fila de herramienta: nombre, frase, primera razón para usarla y comparar. */
export function ToolRow({
  tool,
  comparing,
  onCompare,
}: {
  tool: Tool
  comparing: boolean
  onCompare: () => void
}) {
  return (
    <li className="relative flex flex-col gap-4 p-5 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:gap-5">
      <ToolMark tool={tool} className="size-12 rounded-xl" />
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-xl font-bold tracking-tight">
          <Link
            href={toolHref(tool.slug)}
            className="after:absolute after:inset-0 focus-visible:outline-offset-[-3px]"
          >
            {tool.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">
          {tool.tagline}
        </p>
        {tool.useIf[0] ? (
          <p className="mt-2.5 flex items-start gap-2 text-sm text-foreground/85">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-lime" />
            <span>
              <span className="sr-only">Úsalo si: </span>
              {tool.useIf[0]}
            </span>
          </p>
        ) : null}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:flex-col sm:items-end">
        <span className="flex gap-1.5">
          <PricingBadge pricing={tool.pricing} />
          <LevelBadge level={tool.level} />
        </span>
        <Chip
          pressed={comparing}
          onClick={onCompare}
          aria-label={`Comparar ${tool.name}`}
          className="relative z-10 max-sm:ml-auto sm:mt-1"
        >
          {comparing ? <Check aria-hidden /> : <Columns2 aria-hidden />}
          Comparar
        </Chip>
      </div>
    </li>
  )
}
