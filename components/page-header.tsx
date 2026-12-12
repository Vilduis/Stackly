import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { cn } from "@/lib/utils"

type Back = { href: string; label: string }

/** Cabecera común de las páginas interiores: volver, título, entradilla y extras. */
export function PageHeader({
  back,
  title,
  description,
  leading,
  children,
  className,
}: {
  back?: Back
  title: React.ReactNode
  description?: React.ReactNode
  leading?: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <header className={cn("max-w-3xl", className)}>
      {back ? <BackLink {...back} /> : null}
      <div className={cn("flex items-center gap-4", back && "mt-8")}>
        {leading}
        <h1 className="min-w-0 font-heading text-title font-bold">{title}</h1>
      </div>
      {description ? (
        <p className="mt-4 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  )
}

function BackLink({ href, label }: Back) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-10 items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft
        aria-hidden
        className="size-4 transition-transform motion-safe:group-hover:-translate-x-0.5"
      />
      {label}
    </Link>
  )
}

/** Título de sección con entradilla opcional; más aire arriba que abajo. */
export function SectionHeading({
  id,
  title,
  description,
  as: Tag = "h2",
  className,
  children,
}: {
  id?: string
  title: React.ReactNode
  description?: React.ReactNode
  as?: "h2" | "h3"
  className?: string
  /** Acción opcional (p. ej. "Ver todo"), alineada al final del encabezado. */
  children?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-8 gap-y-4",
        className
      )}
    >
      <div>
        <Tag id={id} className="font-heading text-section font-bold">
          {title}
        </Tag>
        {description ? (
          <p className="mt-3 max-w-xl text-pretty text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </div>
  )
}
