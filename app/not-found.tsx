import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Search } from "lucide-react"

import { StatePage } from "@/components/state-page"
import { buttonVariants } from "@/components/ui/button"
import { catalogHref } from "@/lib/links"

export const metadata: Metadata = {
  title: "Página no encontrada",
}

export default function NotFound() {
  return (
    <StatePage
      code="404"
      title="Esta página no está en el catálogo"
      description="Puede que el enlace esté mal escrito o que la herramienta haya cambiado de nombre. Búscala en el catálogo o vuelve al inicio."
    >
      <Link href={catalogHref()} className={buttonVariants({ size: "lg" })}>
        <Search aria-hidden />
        Buscar en el catálogo
      </Link>
      <Link
        href="/"
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        <ArrowLeft aria-hidden />
        Volver al inicio
      </Link>
    </StatePage>
  )
}
