import type { Metadata } from "next"

import {
  CatalogPage,
  type CatalogSearchParams,
} from "@/components/catalog-page"
import { buildMetadata } from "@/lib/metadata"

export const metadata: Metadata = buildMetadata({
  title: "Catálogo",
  description:
    "Todas las herramientas de Stackly por categoría, con buscador y filtros de nivel y precio.",
  path: "/catalogo",
})

export default function CatalogIndexPage({
  searchParams,
}: {
  searchParams: CatalogSearchParams
}) {
  return <CatalogPage category={null} searchParams={searchParams} />
}
