import { Check, X } from "lucide-react"

import { cn } from "@/lib/utils"

export function ReasonList({
  items,
  positive,
}: {
  items: string[]
  positive: boolean
}) {
  const Icon = positive ? Check : X

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm text-muted-foreground">
          <span
            aria-hidden
            className={cn(
              "mt-px flex size-5 shrink-0 items-center justify-center rounded-full",
              positive ? "bg-lime/12 text-lime" : "bg-rose/15 text-rose"
            )}
          >
            <Icon className="size-3.5" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}
