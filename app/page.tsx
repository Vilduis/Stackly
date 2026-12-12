import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Columns2 } from "lucide-react"

import { HeroStack } from "@/components/hero-stack"
import { SectionHeading } from "@/components/page-header"
import { ReasonList } from "@/components/reason-list"
import { RoutePlanner } from "@/components/route-planner"
import { buttonVariants } from "@/components/ui/button"
import { CATEGORIES } from "@/lib/categories"
import { countLabel } from "@/lib/format"
import { categoryHref, compareHref, toolHref } from "@/lib/links"
import { toPlannerTool } from "@/lib/routes"
import { countToolsByCategory, getTool, getTools } from "@/lib/tools"
import type { Tool } from "@/lib/types"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

/** Ancho de cada categoría en la rejilla de 12 columnas: filas de 3, 4 y 2. */
const CATEGORY_SPANS = [
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-6",
  "lg:col-span-6",
]

const EXAMPLE_TOOL = "supabase"

export default async function HomePage() {
  const [counts, tools, example] = await Promise.all([
    countToolsByCategory(),
    getTools(),
    getTool(EXAMPLE_TOOL),
  ])

  return (
    <main>
      <section className="atmosphere">
        <div className="container-page grid items-center gap-x-12 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]">
          <div>
            <h1 className="max-w-4xl font-heading text-hero font-bold">
              Elige las herramientas de tu próxima web.
            </h1>
            <p className="mt-7 max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
              Dinos qué vas a construir y te proponemos un stack completo. Cada
              una de las {tools.length} herramientas te dice cuándo conviene y
              cuándo no, con enlaces solo a sus webs oficiales.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/catalogo"
                className={buttonVariants({
                  size: "lg",
                  className: "group h-13 rounded-full px-7 text-base",
                })}
              >
                Explorar el catálogo
                <ArrowRight
                  aria-hidden
                  className="transition-transform motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href={compareHref()}
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "h-13 rounded-full px-7 text-base",
                })}
              >
                <Columns2 aria-hidden />
                Comparar herramientas
              </Link>
            </div>
          </div>

          <div className="max-lg:hidden">
            <HeroStack tools={tools} counts={counts} />
          </div>
        </div>
      </section>

      <section
        id="armar"
        aria-labelledby="armar-titulo"
        className="container-page scroll-mt-24"
      >
        <SectionHeading
          id="armar-titulo"
          title="¿Qué vas a construir?"
          description="Elige un tipo de proyecto. Cada pieza del stack combina con las demás y puedes cambiarla por otra de su categoría."
        />
        <div className="mt-9">
          <RoutePlanner tools={tools.map(toPlannerTool)} />
        </div>
      </section>

      <section
        id="categorias"
        aria-labelledby="categorias-titulo"
        className="container-page mt-28 scroll-mt-24 sm:mt-36"
      >
        <SectionHeading
          id="categorias-titulo"
          title="Nueve categorías, una decisión a la vez."
        />
        <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {CATEGORIES.map((category, index) => (
            <li key={category.slug} className={CATEGORY_SPANS[index]}>
              <Link
                href={categoryHref(category.slug)}
                className="surface surface-link group flex h-full flex-col p-6 sm:min-h-44"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {countLabel(counts[category.slug] ?? 0, "herramienta")}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:text-lime group-hover:opacity-100"
                  />
                </span>
                <span className="mt-auto pt-5 font-heading text-2xl font-bold tracking-tight sm:pt-8">
                  {category.name}
                </span>
                <span className="mt-1.5 text-sm text-pretty text-muted-foreground">
                  {category.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {example ? <FitTeaser tool={example} /> : null}
    </main>
  )
}

function FitTeaser({ tool }: { tool: Tool }) {
  return (
    <section
      id="fichas"
      aria-labelledby="fichas-titulo"
      className="container-page mt-28 scroll-mt-24 sm:mt-36"
    >
      <SectionHeading
        id="fichas-titulo"
        title="Cada ficha te dice cuándo sí y cuándo no."
        description={`Así lo explica la ficha de ${tool.name}. Todas siguen el mismo formato.`}
      >
        <Link
          href={toolHref(tool.slug)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime underline-offset-4 hover:underline"
        >
          Ver la ficha de {tool.name}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </SectionHeading>
      <div className="mt-9 grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_minmax(0,0.78fr)] lg:gap-4">
        <FitCard tool={tool} positive />
        <FitCard tool={tool} positive={false} />
        <Link
          href={compareHref()}
          className="group flex min-h-56 flex-col justify-between rounded-[var(--radius-3xl)] bg-lime p-7 text-primary-foreground transition-[background-color] hover:bg-[color-mix(in_oklch,var(--lime),white_15%)] md:col-span-2 lg:col-span-1"
        >
          <span className="font-heading text-[1.75rem] leading-tight font-bold tracking-tight text-balance">
            Compara dos herramientas lado a lado
          </span>
          <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold">
            Abrir comparador
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
            />
          </span>
        </Link>
      </div>
    </section>
  )
}

function FitCard({ tool, positive }: { tool: Tool; positive: boolean }) {
  return (
    <Link
      href={toolHref(tool.slug)}
      className="surface surface-link flex flex-col p-7"
    >
      <span className="font-heading text-2xl font-bold tracking-tight">
        {positive ? "Úsalo si…" : "Evítalo si…"}
      </span>
      <span className="mt-5">
        <ReasonList
          items={positive ? tool.useIf : tool.avoidIf}
          positive={positive}
        />
      </span>
    </Link>
  )
}
