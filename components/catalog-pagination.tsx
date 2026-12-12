import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

/** Páginas a cada lado de la actual antes de resumir con "…". */
const PAGE_WINDOW = 1

export function CatalogPagination({
  page,
  pageCount,
  onChange,
}: {
  page: number
  pageCount: number
  onChange: (page: number) => void
}) {
  if (pageCount < 2) {
    return null
  }

  return (
    <Pagination className="mt-10">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            disabled={page === 1}
            onClick={() => onChange(page - 1)}
          />
        </PaginationItem>
        {pageItems(page, pageCount).map((item, index) =>
          item === null ? (
            <PaginationItem key={`hueco-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <PaginationLink
                isActive={item === page}
                aria-label={`Ir a la página ${item}`}
                onClick={() => onChange(item)}
              >
                {item}
              </PaginationLink>
            </PaginationItem>
          )
        )}
        <PaginationItem>
          <PaginationNext
            disabled={page === pageCount}
            onClick={() => onChange(page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

/** Números a mostrar: la primera, la última y las cercanas a la actual; null es "…". */
function pageItems(current: number, total: number): (number | null)[] {
  const items: (number | null)[] = []
  let previous = 0

  for (let page = 1; page <= total; page++) {
    const isEdge = page === 1 || page === total
    const isNear = Math.abs(page - current) <= PAGE_WINDOW

    if (!isEdge && !isNear) {
      continue
    }

    if (previous && page - previous > 1) {
      items.push(null)
    }

    items.push(page)
    previous = page
  }

  return items
}
