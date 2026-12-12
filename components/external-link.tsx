import { cn } from "@/lib/utils"

/** Enlace a una web oficial: siempre en pestaña nueva y sin pasar el opener. */
export function ExternalLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  )
}

export const quietLink = cn(
  "inline-flex items-center gap-1.5 rounded-sm text-muted-foreground transition-colors hover:text-foreground max-sm:min-h-10 [&>svg]:size-3.5"
)
