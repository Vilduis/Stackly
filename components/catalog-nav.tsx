"use client"

import { CATEGORY_GROUPS, getCategory } from "@/lib/categories"
import type { CategorySlug } from "@/lib/types"

type Target = CategorySlug | "todas"

const item =
  "flex min-h-10 items-center justify-between gap-3 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground"

const count =
  "font-mono text-xs tabular-nums text-muted-foreground [[aria-current=page]_&]:text-lime"

/** Menú de categorías del catálogo. Son enlaces reales; un clic normal cambia sin recargar. */
export function CatalogNav({
  active,
  counts,
  total,
  hrefFor,
  onSelect,
}: {
  active: Target
  counts: Record<string, number>
  total: number
  hrefFor: (target: Target) => string
  onSelect: (target: Target) => void
}) {
  function link(target: Target, label: string, amount: number) {
    return (
      <a
        href={hrefFor(target)}
        aria-current={active === target ? "page" : undefined}
        onClick={(event) => {
          // Ctrl/Cmd/Mayús + clic o clic central: que el navegador abra la pestaña.
          if (
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return
          }

          event.preventDefault()
          onSelect(target)
        }}
        className={item}
      >
        <span className="truncate">{label}</span>
        <span className={count}>{amount}</span>
      </a>
    )
  }

  return (
    <div className="grid gap-6">
      {link("todas", "Todo el catálogo", total)}

      {CATEGORY_GROUPS.map((group) => (
        <div key={group.label}>
          <h2 className="px-3 label-mono text-muted-foreground/80">
            {group.label}
          </h2>
          <ul className="mt-2 grid gap-0.5">
            {group.slugs.map((slug) => (
              <li key={slug}>
                {link(slug, getCategory(slug)?.name ?? slug, counts[slug] ?? 0)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
