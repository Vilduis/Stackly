import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Search } from "lucide-react"

import { StatePage } from "@/components/state-page"
import { buttonVariants } from "@/components/ui/button"
import { searchHref } from "@/lib/links"

export const metadata: Metadata = {
  title: "Página no encontrada",
}

export default function NotFound() {
  return (
    <StatePage
      code="404"
      title="Esta página no está en el catálogo"
      description="Puede que el enlace esté mal escrito o que la herramienta haya cambiado de nombre. Búscala por su nombre o vuelve a las categorías."
    >
      <Link href={searchHref()} className={buttonVariants({ size: "lg" })}>
        <Search aria-hidden />
        Buscar con filtros
      </Link>
      <Link
        href="/#categorias"
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        <ArrowLeft aria-hidden />
        Ver categorías
      </Link>
    </StatePage>
  )
}
