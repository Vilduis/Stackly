import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Comparator } from "@/components/comparator"
import { PageHeader } from "@/components/page-header"
import { buildMetadata } from "@/lib/metadata"
import { toCompareOption } from "@/lib/routes"
import { getTool, getTools } from "@/lib/tools"

const DEFAULT_PAIR = ["nextjs", "astro"] as const

export const metadata: Metadata = buildMetadata({
  title: "Comparar",
  description:
    "Compara dos herramientas lado a lado: precio, nivel, cuándo usarlas, cuándo evitarlas y cómo empezar.",
  path: "/comparar",
})

type ComparePageProps = {
  searchParams: Promise<{ a?: string | string[]; b?: string | string[] }>
}

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export default async function ComparePage({ searchParams }: ComparePageProps) {
  const params = await searchParams
  const [tools, a, b] = await Promise.all([
    getTools(),
    getTool(first(params.a) ?? DEFAULT_PAIR[0]).then(
      (tool) => tool ?? getTool(DEFAULT_PAIR[0])
    ),
    getTool(first(params.b) ?? DEFAULT_PAIR[1]).then(
      (tool) => tool ?? getTool(DEFAULT_PAIR[1])
    ),
  ])

  if (!a || !b) {
    notFound()
  }

  return (
    <main className="atmosphere">
      <div className="container-page pt-12 sm:pt-16">
        <PageHeader
          title="Comparar herramientas"
          description="Pon dos herramientas lado a lado: precio, nivel, cuándo conviene cada una y cómo se empieza."
        />
        <div className="mt-10">
          <Comparator options={tools.map(toCompareOption)} a={a} b={b} />
        </div>
      </div>
    </main>
  )
}
