import { Badge } from "@/components/ui/badge"
import { LEVEL_LABELS, LEVEL_STEPS, PRICING_LABELS } from "@/lib/labels"
import type { Level, Pricing } from "@/lib/types"
import { cn } from "@/lib/utils"

const PRICING_STYLES: Record<Pricing, string> = {
  gratis: "bg-lime/12 text-lime",
  freemium: "bg-violet/15 text-violet",
  pago: "bg-rose/15 text-rose",
}

export function PricingBadge({ pricing }: { pricing: Pricing }) {
  return (
    <Badge className={cn("h-6 px-2.5", PRICING_STYLES[pricing])}>
      {PRICING_LABELS[pricing]}
    </Badge>
  )
}

export function LevelBadge({ level }: { level: Level }) {
  const steps = LEVEL_STEPS[level]

  return (
    <Badge variant="outline" className="h-6 gap-1.5 border-input px-2.5">
      <span aria-hidden className="flex gap-0.5">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={cn(
              "h-2 w-1 rounded-full",
              step <= steps ? "bg-lime" : "bg-foreground/20"
            )}
          />
        ))}
      </span>
      {LEVEL_LABELS[level]}
    </Badge>
  )
}
