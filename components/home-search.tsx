"use client"

import { useRouter } from "next/navigation"
import { useId, useMemo, useState } from "react"
import { ArrowRight, CornerDownLeft, Search } from "lucide-react"

import { ToolMark } from "@/components/tool-mark"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { catalogHref } from "@/lib/links"
import { quickSearch, type QuickSearchItem } from "@/lib/quick-search"
import { cn } from "@/lib/utils"

const MAX_SUGGESTIONS = 6

/** Buscador del hero: sugiere herramientas y categorías mientras escribes; Enter sin elegir busca en todo el catálogo. */
export function HomeSearch({ items }: { items: QuickSearchItem[] }) {
  const router = useRouter()
  const id = useId()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  // -1: nada elegido, Enter envía la búsqueda completa.
  const [active, setActive] = useState(-1)

  const term = query.trim()
  const suggestions = useMemo(
    () => (term ? quickSearch(items, term, MAX_SUGGESTIONS) : []),
    [items, term]
  )
  // La última opción siempre es ver todos los resultados.
  const options = term
    ? [
        ...suggestions.map((item) => ({ key: item.id, href: item.href, item })),
        { key: "todos", href: catalogHref(term), item: null },
      ]
    : []
  const expanded = open && options.length > 0
  const optionId = (index: number) => `${id}-opcion-${index}`

  function go(href: string) {
    setOpen(false)
    router.push(href)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    const count = options.length

    if (event.key === "ArrowDown" && count) {
      event.preventDefault()
      setOpen(true)
      setActive((active + 1) % count)
    } else if (event.key === "ArrowUp" && count) {
      event.preventDefault()
      setOpen(true)
      setActive(active <= 0 ? count - 1 : active - 1)
    } else if (event.key === "Escape" && expanded) {
      event.preventDefault()
      setOpen(false)
      setActive(-1)
    } else if (event.key === "Enter" && expanded && active >= 0) {
      event.preventDefault()

      // No elegir mientras un IME está componiendo caracteres.
      if (event.nativeEvent.isComposing || event.keyCode === 229) {
        return
      }

      go(options[active].href)
    }
  }

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        go(catalogHref(query))
      }}
      className="flex gap-2.5"
    >
      <div className="relative flex-1">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-4 z-10 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          name="q"
          role="combobox"
          aria-label="Buscar herramientas"
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={`${id}-lista`}
          aria-activedescendant={
            expanded && active >= 0 ? optionId(active) : undefined
          }
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(-1)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          placeholder="React, Tailwind, Postgres…"
          className="h-14 pl-11 text-base md:text-base"
        />

        <div
          id={`${id}-lista`}
          role="listbox"
          aria-label="Sugerencias"
          hidden={!expanded}
          className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-xl border border-input bg-popover p-1.5 shadow-[0_24px_60px_-20px_oklch(0.05_0.03_310/85%)]"
        >
          {options.map((option, index) => (
            <div
              key={option.key}
              id={optionId(index)}
              role="option"
              aria-selected={index === active}
              // Evita que el input pierda el foco antes del clic.
              onMouseDown={(event) => event.preventDefault()}
              onPointerMove={() => setActive(index)}
              onClick={() => go(option.href)}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5",
                index === active && "bg-muted",
                !option.item && "mt-1 border-t border-border pt-3"
              )}
            >
              {option.item ? (
                <>
                  {option.item.slug ? (
                    <ToolMark
                      tool={{ slug: option.item.slug, name: option.item.title }}
                      className="size-8 rounded-md text-xs"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground ring-1 ring-border"
                    >
                      <ArrowRight className="size-3.5" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">
                      {option.item.title}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {option.item.hint}
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-md bg-lime/15 text-lime"
                  >
                    <Search className="size-3.5" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm">
                    {suggestions.length
                      ? "Ver todos los resultados de "
                      : "Sin coincidencias rápidas. Buscar "}
                    <span className="font-semibold">«{term}»</span>
                  </span>
                </>
              )}
              {index === active ? (
                <CornerDownLeft
                  aria-hidden
                  className="size-4 shrink-0 text-lime"
                />
              ) : null}
            </div>
          ))}
        </div>

        <p aria-live="polite" className="sr-only">
          {expanded
            ? `${suggestions.length} sugerencias. Usa las flechas para elegir.`
            : ""}
        </p>
      </div>
      <Button
        type="submit"
        variant="secondary"
        size="lg"
        className="h-14 rounded-xl px-6"
      >
        Buscar
      </Button>
    </form>
  )
}
