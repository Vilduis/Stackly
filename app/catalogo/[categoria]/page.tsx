import type { Metadata } from "next"
import { notFound } from "next/navigation"

import {
  CatalogPage,
  type CatalogSearchParams,
} from "@/components/catalog-page"
import { getCategory } from "@/lib/categories"
import { categoryHref } from "@/lib/links"
import { buildMetadata } from "@/lib/metadata"

type CategoryPageProps = {
  params: Promise<{ categoria: string }>
  searchParams: CatalogSearchParams
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const category = getCategory((await params).categoria)

  if (!category) {
    return {}
  }

  return buildMetadata({
    title: category.name,
    description: category.description,
    path: categoryHref(category.slug),
  })
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const category = getCategory((await params).categoria)

  if (!category) {
    notFound()
  }

  return <CatalogPage category={category.slug} searchParams={searchParams} />
}
