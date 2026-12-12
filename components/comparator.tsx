"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  ExternalLink as ExternalIcon,
} from "lucide-react"

import { CodeSnippet } from "@/components/code-snippet"
import { ExternalLink, quietLink } from "@/components/external-link"
import { ReasonList } from "@/components/reason-list"
import { LevelBadge, PricingBadge } from "@/components/tool-badges"
import { ToolCombobox } from "@/components/tool-combobox"
import { ToolMark } from "@/components/tool-mark"
import { Button } from "@/components/ui/button"
import { getCategory } from "@/lib/categories"
import { categoryHref, compareHref, toolHref } from "@/lib/links"
import { combines, type CompareOption } from "@/lib/routes"
import type { Tool } from "@/lib/types"
import { cn } from "@/lib/utils"

type Row = {
  label: string
  render: (tool: Tool) => React.ReactNode
}

/** Qué relación hay entre las dos: el dato que más ayuda a decidir. */
function relationOf(a: Tool, b: Tool) {
  if (a.slug === b.slug) {
    return {
      label: "Misma herramienta",
      text: "Has elegido la misma herramienta dos veces. Cambia una para comparar.",
    }
  }

  if (a.category === b.category) {
    return {
      label: "Compiten",
      text: "Son de la misma categoría: ocupan el mismo hueco en tu proyecto, así que normalmente eliges una.",
    }
  }

  return combines(a, b)
    ? {
        label: "Se complementan",
        text: "Son de categorías distintas y suelen ir juntas: no compiten, puedes usar las dos.",
      }
    : {
        label: "Partes distintas",
        text: "Son de categorías distintas: no compiten, cubren partes diferentes de tu web.",
      }
}

export function Comparator({
  options,
  a,
  b,
}: {
  options: CompareOption[]
  a: Tool
  b: Tool
}) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const bySlug = new Map(options.map((option) => [option.slug, option]))

  function go(nextA: string, nextB: string) {
    startTransition(() => {
      router.replace(compareHref(nextA, nextB), { scroll: false })
    })
  }

  const pair = [a, b]
  const relation = relationOf(a, b)

  const rows: Row[] = [
    {
      label: "Úsalo si…",
      render: (tool) => <ReasonList items={tool.useIf} positive />,
    },
    {
      label: "Mejor evítalo si…",
      render: (tool) => <ReasonList items={tool.avoidIf} positive={false} />,
    },
    {
      label: "Primer paso",
      render: (tool) => {
        const step = tool.start.find((item) => item.code) ?? tool.start[0]

        return (
          <>
            <p className="text-sm text-pretty">{step?.text}</p>
            {step?.code ? (
              <div className="mt-3">
                <CodeSnippet code={step.code} />
              </div>
            ) : null}
          </>
        )
      },
    },
    {
      label: "Combina bien con",
      render: (tool) => (
        <ul className="flex flex-wrap gap-2">
          {tool.pairsWith.map((slug) => {
            const partner = bySlug.get(slug)

            return partner ? (
              <li key={slug}>
                <Link
                  href={toolHref(slug)}
                  className="inline-flex min-h-9 items-center gap-2 rounded-full border border-input py-1 pr-3 pl-1 text-sm transition-colors hover:border-lime/50 hover:bg-muted"
                >
                  <ToolMark
                    tool={partner}
                    className="size-7 rounded-full text-[0.625rem]"
                  />
                  {partner.name}
                </Link>
              </li>
            ) : null
          })}
        </ul>
      ),
    },
  ]

  return (
    <div
      aria-busy={pending}
      className="transition-opacity duration-200 aria-busy:opacity-60"
    >
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-5">
        <DuelCard
          tool={a}
          label="Primera herramienta"
          rival={b}
          options={options}
          onChange={(slug) => go(slug, b.slug)}
        />
        <div className="flex items-center justify-center gap-3 md:flex-col">
          <span
            aria-hidden
            className="flex size-12 items-center justify-center rounded-full border border-input bg-background font-heading text-base font-bold text-muted-foreground"
          >
            vs
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => go(b.slug, a.slug)}
            aria-label={`Intercambiar ${a.name} y ${b.name}`}
            className="size-11 rounded-full sm:size-10"
          >
            <ArrowLeftRight />
          </Button>
        </div>
        <DuelCard
          tool={b}
          label="Segunda herramienta"
          rival={a}
          options={options}
          onChange={(slug) => go(a.slug, slug)}
        />
      </div>

      <div
        role="status"
        aria-live="polite"
        className="mt-4 flex flex-col gap-3 rounded-xl border border-border bg-card/60 px-5 py-4 sm:flex-row sm:items-center sm:gap-4"
      >
        <span className="inline-flex h-7 shrink-0 items-center self-start rounded-full bg-foreground px-3 label-mono text-background sm:self-auto">
          {relation.label}
        </span>
        <p className="text-sm text-pretty text-foreground/85">
          {relation.text}
        </p>
      </div>

      {/* Escritorio: tabla con la cabecera fija bajo la barra del sitio. */}
      <table className="mt-12 hidden w-full table-fixed border-separate border-spacing-0 text-left md:table">
        <caption className="sr-only">
          Comparación entre {a.name} y {b.name}
        </caption>
        <colgroup>
          <col className="w-44" />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <td className="compare-sticky" />
            {pair.map((tool, index) => (
              <th
                key={tool.slug}
                scope="col"
                className={cn(
                  "compare-sticky px-6 py-3 font-normal",
                  index === 1 && "border-l"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <ToolMark tool={tool} className="size-8 rounded-md text-xs" />
                  <span className="truncate font-heading text-base font-bold">
                    {tool.name}
                  </span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="align-top">
          {rows.map((row) => (
            <tr key={row.label}>
              <th
                scope="row"
                className="border-b py-7 pr-6 text-sm font-semibold text-muted-foreground"
              >
                {row.label}
              </th>
              {pair.map((tool, index) => (
                <td
                  key={tool.slug}
                  className={cn(
                    "border-b px-6 py-7",
                    index === 1 && "border-l"
                  )}
                >
                  {row.render(tool)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Móvil: una sección por criterio, cada herramienta con su nombre. */}
      <dl className="mt-10 md:hidden">
        {rows.map((row) => (
          <div key={row.label} className="border-t border-border py-5">
            <dt className="font-heading text-lg font-bold">{row.label}</dt>
            {pair.map((tool) => (
              <dd key={tool.slug} className="mt-4">
                <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold">
                  <ToolMark
                    tool={tool}
                    className="size-6 rounded-md text-[0.625rem]"
                  />
                  {tool.name}
                </p>
                {row.render(tool)}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </div>
  )
}

function DuelCard({
  tool,
  label,
  rival,
  options,
  onChange,
}: {
  tool: Tool
  label: string
  rival: Tool
  options: CompareOption[]
  onChange: (slug: string) => void
}) {
  const category = getCategory(tool.category)

  return (
    <section
      aria-label={tool.name}
      className="surface flex min-w-0 flex-col p-5 sm:p-6"
    >
      <ToolCombobox
        label={label}
        value={tool}
        rival={rival}
        options={options}
        onChange={onChange}
      />

      <div className="mt-7 flex items-center gap-4">
        <ToolMark tool={tool} className="size-16 rounded-2xl text-xl" />
        <div className="min-w-0">
          <h2 className="font-heading text-subsection font-bold">
            {tool.name}
          </h2>
          <Link
            href={categoryHref(tool.category)}
            className="mt-1 inline-flex label-mono text-muted-foreground hover:text-foreground"
          >
            {category?.name}
          </Link>
        </div>
      </div>

      <p className="mt-5 text-pretty text-foreground/85">{tool.tagline}</p>

      <div className="mt-5 mb-7 flex flex-wrap gap-1.5">
        <PricingBadge pricing={tool.pricing} />
        <LevelBadge level={tool.level} />
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5">
        <Link
          href={toolHref(tool.slug)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime underline-offset-4 hover:underline"
        >
          Ver ficha<span className="sr-only"> de {tool.name}</span>
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <ExternalLink href={tool.website} className={cn(quietLink, "text-sm")}>
          <ExternalIcon aria-hidden />
          Web oficial<span className="sr-only"> de {tool.name}</span>
        </ExternalLink>
        {tool.docs ? (
          <ExternalLink href={tool.docs} className={cn(quietLink, "text-sm")}>
            <BookOpen aria-hidden />
            Documentación<span className="sr-only"> de {tool.name}</span>
          </ExternalLink>
        ) : null}
      </div>
    </section>
  )
}
