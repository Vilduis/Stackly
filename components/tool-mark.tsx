import { getLogo } from "@/lib/logos"
import type { Tool } from "@/lib/types"
import { cn } from "@/lib/utils"

export function ToolMark({
  tool,
  className,
}: {
  tool: Pick<Tool, "slug" | "name">
  className?: string
}) {
  const logo = getLogo(tool.slug)

  const initial = tool.name
    .replace(/[^a-z0-9]/gi, "")
    .charAt(0)
    .toUpperCase()

  const scale = logo && logo.ratio > 1.4 ? "w-[76%]" : "size-[62%]"
  const gradientId = logo?.gradient ? `logo-${tool.slug}` : null
  const fill = gradientId
    ? `url(#${gradientId})`
    : logo?.fondo
      ? "#fff"
      : (logo?.dark ?? "currentColor")

  return (
    <span
      aria-hidden
      style={logo?.fondo ? { backgroundColor: logo.fondo } : undefined}
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted font-heading text-base font-bold ring-1 ring-border",
        logo ? "text-foreground/80" : "text-lime",
        className
      )}
    >
      {logo ? (
        <svg
          viewBox={logo.viewBox}
          className={scale}
          fill={fill}
          role="presentation"
        >
          {logo.gradient && gradientId ? (
            <defs>
              <linearGradient
                id={gradientId}
                x1={logo.gradient.x1}
                y1={logo.gradient.y1}
                x2={logo.gradient.x2}
                y2={logo.gradient.y2}
              >
                {logo.gradient.stops.map((stop) => (
                  <stop
                    key={stop.offset}
                    offset={stop.offset}
                    stopColor={stop.color}
                  />
                ))}
              </linearGradient>
            </defs>
          ) : null}
          <path d={logo.path} />
        </svg>
      ) : (
        initial
      )}
    </span>
  )
}
