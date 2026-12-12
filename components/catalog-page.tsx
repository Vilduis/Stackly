import { Catalog } from "@/components/catalog"
import { readCatalogState } from "@/lib/search"
import { getTools } from "@/lib/tools"
import type { CategorySlug } from "@/lib/types"

export type CatalogSearchParams = Promise<
  Record<string, string | string[] | undefined>
>

/** Vista común de /catalogo y /catalogo/[categoria]: solo cambia la categoría inicial. */
export async function CatalogPage({
  category,
  searchParams,
}: {
  category: CategorySlug | null
  searchParams: CatalogSearchParams
}) {
  const [params, tools] = await Promise.all([searchParams, getTools()])
  const initial = readCatalogState((key) => {
    const value = params[key]

    return (Array.isArray(value) ? value[0] : value) ?? null
  }, category)

  return (
    <main className="atmosphere">
      <Catalog tools={tools} initial={initial} />
    </main>
  )
}
