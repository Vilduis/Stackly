import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowRight,
  BookOpen,
  Columns2,
  ExternalLink as ExternalIcon,
} from "lucide-react"

import { CodeSnippet } from "@/components/code-snippet"
import { ExternalLink } from "@/components/external-link"
import { PageHeader, SectionHeading } from "@/components/page-header"
import { ReasonList } from "@/components/reason-list"
import { LevelBadge, PricingBadge } from "@/components/tool-badges"
import { ToolMark } from "@/components/tool-mark"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { getCategory } from "@/lib/categories"
import { categoryHref, compareHref, toolHref } from "@/lib/links"
import { buildMetadata } from "@/lib/metadata"
import { sortByLevel } from "@/lib/routes"
import {
  getTool,
  getTools,
  getToolsBySlugs,
  getToolsByCategory,
} from "@/lib/tools"
import type { Tool } from "@/lib/types"
import { cn } from "@/lib/utils"

type ToolPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const tools = await getTools()

  return tools.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params
  const tool = await getTool(slug)

  if (!tool) {
    return {}
  }

  const category = getCategory(tool.category)

  return buildMetadata({
    title: tool.name,
    socialTitle: category ? `${tool.name} — ${category.name}` : tool.name,
    description: tool.tagline,
    path: toolHref(tool.slug),
    type: "article",
    keywords: tool.tags,
  })
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params
  const tool = await getTool(slug)

  if (!tool) {
    notFound()
  }

  const category = getCategory(tool.category)
  const [siblings, pairs] = await Promise.all([
    getToolsByCategory(tool.category),
    getToolsBySlugs(tool.pairsWith),
  ])
  const alternatives = sortByLevel(siblings).filter(
    (other) => other.slug !== tool.slug
  )

  return (
    <main className="atmosphere">
      <div className="container-page pt-12 sm:pt-16">
        <PageHeader
          back={
            category
              ? { href: categoryHref(category.slug), label: category.name }
              : undefined
          }
          leading={
            <ToolMark tool={tool} className="size-16 rounded-2xl text-2xl" />
          }
          title={tool.name}
          description={tool.tagline}
        >
          <div className="mt-6 flex flex-wrap items-center gap-1.5">
            <PricingBadge pricing={tool.pricing} />
            <LevelBadge level={tool.level} />
            {tool.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="h-6 border-input px-2.5 font-mono font-normal text-muted-foreground"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </PageHeader>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-14">
          <div className="min-w-0 max-lg:order-1 lg:col-start-1 lg:row-start-1">
            <FitSection tool={tool} />
          </div>

          <div className="min-w-0 space-y-20 max-lg:order-3 lg:col-start-1 lg:row-start-2">
            <section aria-labelledby="que-es">
              <SectionHeading id="que-es" title="Qué es" />
              <p className="mt-5 max-w-prose text-lg leading-relaxed text-pretty text-foreground/90">
                {tool.description}
              </p>
            </section>

            {pairs.length > 0 ? <PairsSection pairs={pairs} /> : null}

            {alternatives.length > 0 && category ? (
              <section aria-labelledby="alternativas">
                <SectionHeading
                  id="alternativas"
                  title={`Alternativas en ${category.name}`}
                  description={`Ordenadas de principiante a avanzado. Compáralas con ${tool.name} lado a lado.`}
                />
                <ol className="surface mt-7 divide-y divide-border overflow-hidden">
                  {alternatives.map((other) => (
                    <AlternativeRow key={other.slug} tool={other} base={tool} />
                  ))}
                </ol>
              </section>
            ) : null}
          </div>

          <aside className="min-w-0 max-lg:order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]">
              <StartPanel tool={tool} />
            </div>
          </aside>
        </div>

        <ClosingBanner tool={tool} rival={alternatives[0]} />
      </div>
    </main>
  )
}

function StartPanel({ tool }: { tool: Tool }) {
  return (
    <section aria-labelledby="empezar" className="surface p-6">
      <h2 id="empezar" className="font-heading text-subsection font-bold">
        Cómo empezar
      </h2>

      <ol className="mt-6 space-y-6">
        {tool.start.map((step, index) => (
          <li key={step.text} className="flex gap-3.5">
            <span
              aria-hidden
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lime/12 font-mono text-xs font-semibold text-lime tabular-nums"
            >
              {index + 1}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-sm leading-snug">{step.text}</p>
              {step.code ? (
                <div className="mt-2.5">
                  <CodeSnippet code={step.code} />
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-7 grid gap-2 border-t border-border pt-6">
        <ExternalLink
          href={tool.website}
          className={cn(buttonVariants(), "w-full")}
        >
          <ExternalIcon aria-hidden />
          Ir a la web
        </ExternalLink>
        {tool.docs ? (
          <ExternalLink
            href={tool.docs}
            className={cn(buttonVariants({ variant: "outline" }), "w-full")}
          >
            <BookOpen aria-hidden />
            Documentación
          </ExternalLink>
        ) : null}
      </div>
    </section>
  )
}

function FitSection({ tool }: { tool: Tool }) {
  return (
    <section aria-labelledby="para-ti">
      <SectionHeading id="para-ti" title="¿Es para ti?" />
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:gap-4">
        <FitList title="Úsalo si…" items={tool.useIf} positive />
        <FitList title="Evítalo si…" items={tool.avoidIf} positive={false} />
      </div>
    </section>
  )
}

function FitList({
  title,
  items,
  positive,
}: {
  title: string
  items: string[]
  positive: boolean
}) {
  return (
    <div className="surface p-6">
      <h3 className="font-heading text-lg font-bold">{title}</h3>
      <div className="mt-5">
        <ReasonList items={items} positive={positive} />
      </div>
    </div>
  )
}

function PairsSection({ pairs }: { pairs: Tool[] }) {
  return (
    <section aria-labelledby="combina">
      <SectionHeading
        id="combina"
        title="Combina bien con"
        description="Herramientas de otras categorías que suelen ir juntas en un mismo proyecto."
      />
      <ul className="mt-7 grid gap-3 sm:grid-cols-3">
        {pairs.map((pair) => (
          <li key={pair.slug}>
            <Link
              href={toolHref(pair.slug)}
              className="surface surface-link flex items-center gap-3 p-3.5"
            >
              <ToolMark tool={pair} className="size-10" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-heading font-bold">
                  {pair.name}
                </span>
                <span className="block truncate label-mono text-muted-foreground">
                  {getCategory(pair.category)?.name}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function AlternativeRow({ tool, base }: { tool: Tool; base: Tool }) {
  return (
    <li className="flex items-center">
      <Link
        href={toolHref(tool.slug)}
        className="group flex min-w-0 flex-1 items-center gap-4 p-4 transition-colors hover:bg-muted/60 focus-visible:-outline-offset-2"
      >
        <ToolMark tool={tool} className="size-10" />
        <span className="min-w-0 flex-1">
          <span className="block font-heading font-bold">{tool.name}</span>
          <span className="block truncate text-sm text-muted-foreground">
            {tool.tagline}
          </span>
        </span>
        <span className="hidden shrink-0 gap-1.5 sm:flex">
          <PricingBadge pricing={tool.pricing} />
          <LevelBadge level={tool.level} />
        </span>
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:text-lime motion-safe:group-hover:translate-x-0.5"
        />
      </Link>
      <Link
        href={compareHref(base.slug, tool.slug)}
        aria-label={`Comparar ${base.name} con ${tool.name}`}
        title="Comparar"
        className="mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-lime sm:mr-3 sm:size-9"
      >
        <Columns2 aria-hidden className="size-4" />
      </Link>
    </li>
  )
}

function ClosingBanner({ tool, rival }: { tool: Tool; rival?: Tool }) {
  const verb = tool.category === "inspiracion" ? "explorar" : "probar"

  return (
    <section className="mt-28 flex flex-col gap-8 rounded-[var(--radius-3xl)] bg-lime p-8 text-primary-foreground sm:p-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-lg">
        <h2 className="font-heading text-section font-bold">
          {rival
            ? `¿Dudas entre ${tool.name} y ${rival.name}?`
            : `¿Listo para ${verb} ${tool.name}?`}
        </h2>
        <p className="mt-3 text-pretty text-primary-foreground/80">
          {rival
            ? "Ponlas lado a lado: precio, nivel, cuándo conviene cada una y cómo se empieza."
            : tool.docs
              ? "Empieza por la documentación oficial: en unos minutos tendrás algo funcionando."
              : "Entra en su web y guarda lo que te inspire para tu próximo proyecto."}
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {rival ? (
          <>
            <Link
              href={compareHref(tool.slug, rival.slug)}
              className={darkButton}
            >
              <Columns2 aria-hidden />
              Comparar con {rival.name}
            </Link>
            <Link href={categoryHref(tool.category)} className={darkOutline}>
              Ver la categoría
              <ArrowRight aria-hidden />
            </Link>
          </>
        ) : (
          <>
            {tool.docs ? (
              <ExternalLink href={tool.docs} className={darkButton}>
                <BookOpen aria-hidden />
                Ver documentación
              </ExternalLink>
            ) : null}
            <ExternalLink
              href={tool.website}
              className={tool.docs ? darkOutline : darkButton}
            >
              <ExternalIcon aria-hidden />
              Ir a la web
            </ExternalLink>
          </>
        )}
      </div>
    </section>
  )
}

const darkButton = cn(
  buttonVariants({ size: "lg" }),
  "bg-primary-foreground text-lime hover:bg-[color-mix(in_oklch,var(--primary-foreground),white_10%)] focus-visible:outline-primary-foreground"
)

const darkOutline = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "border-primary-foreground/30 bg-transparent text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/8 focus-visible:outline-primary-foreground"
)
