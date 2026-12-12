import Link from "next/link"
import { ArrowRight, Columns2 } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { compareHref } from "@/lib/links"
import type { Tool } from "@/lib/types"

/** Barra flotante con las herramientas marcadas para comparar. */
export function CompareBar({
  selected,
  onClear,
}: {
  selected: Pick<Tool, "slug" | "name">[]
  onClear: () => void
}) {
  const [first, second] = selected

  if (!first) {
    return null
  }

  return (
    <div className="sticky bottom-4 z-40 mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-input bg-popover/95 px-4 py-3 shadow-[0_16px_40px_-12px_oklch(0.05_0.03_310/80%)] backdrop-blur-md">
      <Columns2 aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      <p role="status" aria-live="polite" className="min-w-0 flex-1 text-sm">
        Comparando: <span className="font-semibold">{first.name}</span>
        {second ? (
          <>
            {" "}
            vs <span className="font-semibold">{second.name}</span>
          </>
        ) : (
          <span className="text-muted-foreground"> · marca otra más</span>
        )}
      </p>
      <Button
        variant="ghost"
        size="sm"
        onClick={onClear}
        className="max-sm:h-10"
      >
        Limpiar
      </Button>
      {second ? (
        <Link
          href={compareHref(first.slug, second.slug)}
          className={buttonVariants({ size: "sm", className: "max-sm:h-10" })}
        >
          Ver comparación
          <ArrowRight />
        </Link>
      ) : null}
    </div>
  )
}
