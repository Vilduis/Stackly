import type { Metadata } from "next"
import { connection } from "next/server"

import { PageHeader } from "@/components/page-header"
import { SearchExplorer } from "@/components/search-explorer"
import { buildMetadata } from "@/lib/metadata"
import { getTools } from "@/lib/tools"

export const metadata: Metadata = buildMetadata({
  title: "Buscar",
  description:
    "Busca entre todas las herramientas de Stackly y filtra por categoría, nivel y precio.",
  path: "/buscar",
})

export default async function SearchPage() {
  await connection()
  const tools = await getTools()

  return (
    <main className="atmosphere">
      <div className="container-page pt-12 sm:pt-16">
        <PageHeader
          title="Buscar herramientas"
          description={`Las ${tools.length} herramientas del catálogo, filtrables por categoría, nivel y precio. Da igual si escribes con o sin acentos.`}
        />
        <div className="mt-10">
          <SearchExplorer tools={tools} />
        </div>
      </div>
    </main>
  )
}
