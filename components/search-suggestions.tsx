import Link from "next/link"

import { chipVariants } from "@/components/ui/chip"
import { searchHref } from "@/lib/links"

const SUGGESTIONS = ["React", "Tailwind", "CSS", "Postgres", "Iconos"]

export function SearchSuggestions() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-muted-foreground">Prueba con</span>
      {SUGGESTIONS.map((term) => (
        <Link key={term} href={searchHref(term)} className={chipVariants()}>
          {term}
        </Link>
      ))}
    </div>
  )
}
