import Link from "next/link"
import { Layers } from "lucide-react"

import { cn } from "@/lib/utils"

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Stackly, inicio"
      className={cn(
        "inline-flex min-h-11 items-center gap-2.5 rounded-md font-heading text-xl font-bold tracking-tight",
        className
      )}
    >
      <Layers aria-hidden strokeWidth={2.25} className="size-5.5 text-lime" />
      stackly
    </Link>
  )
}
