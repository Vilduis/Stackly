import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { LineView } from "@/components/line-view"
import { PageHeader } from "@/components/page-header"
import { CATEGORIES, getCategory } from "@/lib/categories"
import { buildMetadata } from "@/lib/metadata"
import { categoryHref } from "@/lib/links"
import { sortByLevel } from "@/lib/routes"
import { getToolsByCategory } from "@/lib/tools"

type CategoryPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = getCategory(slug)

  if (!category) {
    return {}
  }

  return buildMetadata({
    title: category.name,
    description: category.description,
    path: categoryHref(category.slug),
  })
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = getCategory(slug)

  if (!category) {
    notFound()
  }

  const tools = sortByLevel(await getToolsByCategory(category.slug))

  return (
    <main className="atmosphere">
      <div className="container-page pt-12 sm:pt-16">
        <PageHeader
          back={{ href: "/#categorias", label: "Categorías" }}
          title={category.name}
          description={category.description}
        />

        <div className="mt-12">
          <LineView tools={tools} />
        </div>
      </div>
    </main>
  )
}
