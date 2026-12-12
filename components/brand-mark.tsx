import Link from "next/link"

import { cn } from "@/lib/utils"

/** Tres capas apiladas: la idea de "stack" dibujada con la paleta de la marca. */
function StackGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 18" aria-hidden className={cn("h-4.5 w-5", className)}>
      <rect x="5" y="0" width="10" height="4" rx="2" fill="var(--violet)" />
      <rect x="2" y="6.5" width="16" height="4" rx="2" fill="var(--lime)" />
      <rect x="0" y="13" width="20" height="5" rx="2.5" fill="var(--lime)" />
    </svg>
  )
}

export function BrandMark({
  glyph = true,
  className,
}: {
  glyph?: boolean
  className?: string
}) {
  return (
    <Link
      href="/"
      aria-label="Stackly, inicio"
      className={cn(
        "inline-flex min-h-11 items-center gap-2.5 rounded-md font-heading text-xl font-bold tracking-tight",
        className
      )}
    >
      {glyph ? <StackGlyph /> : null}
      stackly
    </Link>
  )
}
