"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowLeftRight, Check, Link2, RotateCcw } from "lucide-react"

import { CopyButton } from "@/components/copy-button"
import { PricingBadge } from "@/components/tool-badges"
import { ToolMark } from "@/components/tool-mark"
import { buttonVariants } from "@/components/ui/button"
import { Chip } from "@/components/ui/chip"
import { getCategory } from "@/lib/categories"
import {
  LEVEL_LABELS,
  LEVEL_STEPS,
  PRICING_LABELS,
  PRICINGS,
} from "@/lib/labels"
import { toolHref } from "@/lib/links"
import {
  combines,
  ROUTE_PRESETS,
  sortByLevel,
  type PlannerTool,
} from "@/lib/routes"
import type { Level } from "@/lib/types"
import { cn } from "@/lib/utils"

const PRICING_TEXT: Record<(typeof PRICINGS)[number], string> = {
  gratis: "text-lime",
  freemium: "text-violet",
  pago: "text-rose",
}

function topLevel(stack: PlannerTool[]): Level {
  return stack.reduce<Level>(
    (max, tool) =>
      LEVEL_STEPS[tool.level] > LEVEL_STEPS[max] ? tool.level : max,
    "principiante"
  )
}

export function RoutePlanner({ tools }: { tools: PlannerTool[] }) {
  const bySlug = useMemo(
    () => new Map(tools.map((tool) => [tool.slug, tool])),
    [tools]
  )
  const [presetId, setPresetId] = useState(ROUTE_PRESETS[0].id)
  const [route, setRoute] = useState<string[]>(ROUTE_PRESETS[0].stations)
  const [open, setOpen] = useState<number | null>(null)

  const resolve = (slugs: string[]) =>
    slugs
      .map((slug) => bySlug.get(slug))
      .filter((tool): tool is PlannerTool => tool !== undefined)

  const preset =
    ROUTE_PRESETS.find((item) => item.id === presetId) ?? ROUTE_PRESETS[0]
  const stack = resolve(route)
  const edited = route.join() !== preset.stations.join()

  function choose(id: string) {
    const next = ROUTE_PRESETS.find((item) => item.id === id)

    if (!next) {
      return
    }

    setPresetId(id)
    setRoute(next.stations)
    setOpen(null)
  }

  function swap(index: number, slug: string) {
    setRoute((current) =>
      current.map((item, position) => (position === index ? slug : item))
    )
    setOpen(null)
  }

  const pricingCounts = PRICINGS.map((pricing) => ({
    pricing,
    count: stack.filter((tool) => tool.pricing === pricing).length,
  })).filter((item) => item.count > 0)
  const level = topLevel(stack)

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-6">
      {/* Proyectos en acordeón: el elegido se despliega con su descripción. */}
      <fieldset className="grid content-start gap-2">
        <legend className="sr-only">Tipo de proyecto</legend>
        {ROUTE_PRESETS.map((item) => {
          const checked = item.id === presetId
          const pieces = resolve(item.stations)

          return (
            <label
              key={item.id}
              className="group grid cursor-pointer rounded-xl border border-border bg-card/40 px-5 py-3.5 transition-colors hover:border-input hover:bg-card has-checked:border-input has-checked:bg-card has-checked:py-5 has-checked:shadow-[0_1px_0_0_oklch(1_0_0/4%)_inset,0_24px_48px_-24px_oklch(0.05_0.03_310/70%)] has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-lime"
            >
              <input
                type="radio"
                name="proyecto"
                value={item.id}
                checked={checked}
                onChange={() => choose(item.id)}
                aria-describedby={checked ? `${item.id}-resumen` : undefined}
                className="sr-only"
              />
              <span className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full bg-foreground/25 transition-colors group-has-checked:bg-lime"
                />
                <span className="flex-1 font-heading text-[0.9375rem] font-semibold">
                  {item.name}
                </span>
                {checked ? null : (
                  <span className="font-mono text-[0.6875rem] text-muted-foreground">
                    {LEVEL_LABELS[topLevel(pieces)]}
                  </span>
                )}
              </span>
              {checked ? (
                <span id={`${item.id}-resumen`} className="mt-2.5 pl-5">
                  <span className="block text-sm text-pretty text-foreground/85">
                    {item.summary}
                  </span>
                  <span className="mt-3 block font-mono text-xs text-muted-foreground tabular-nums">
                    {pieces.length} piezas · nivel{" "}
                    {LEVEL_LABELS[topLevel(pieces)].toLowerCase()}
                  </span>
                </span>
              ) : null}
            </label>
          )
        })}
      </fieldset>

      <section aria-labelledby="stack-titulo" className="surface p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <h3
            id="stack-titulo"
            className="min-w-0 flex-1 font-heading text-subsection font-bold"
          >
            Tu stack para {preset.name.toLowerCase()}
          </h3>
          {edited ? (
            <button
              type="button"
              onClick={() => choose(preset.id)}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              <RotateCcw aria-hidden />
              Restaurar
            </button>
          ) : null}
        </div>

        {/* Piezas unidas por una línea guía, como las capas del hero. */}
        <ol
          key={presetId}
          className="relative mt-6 grid gap-1 before:absolute before:top-6 before:bottom-6 before:left-[1.375rem] before:w-px before:bg-gradient-to-b before:from-input before:via-input before:to-transparent"
        >
          {stack.map((tool, index) => {
            const partner = stack
              .slice(0, index)
              .find((other) => combines(other, tool))
            const alternatives = sortByLevel(
              tools.filter(
                (other) =>
                  other.category === tool.category &&
                  !route.some(
                    (slug, position) =>
                      slug === other.slug && position !== index
                  )
              )
            )

            return (
              <li
                key={index}
                style={{ "--step": index } as React.CSSProperties}
                className="stack-row relative py-2.5"
              >
                <div className="flex items-center gap-4">
                  <ToolMark
                    tool={tool}
                    className="size-11 rounded-xl bg-card shadow-[0_0_0_4px_var(--card)]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="label-mono text-muted-foreground">
                      {getCategory(tool.category)?.name}
                    </p>
                    <Link
                      href={toolHref(tool.slug)}
                      className="block truncate rounded-sm font-heading text-lg font-bold tracking-tight decoration-lime underline-offset-4 hover:underline sm:text-xl"
                    >
                      {tool.name}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 empty:hidden">
                      <span className="sm:hidden">
                        <PricingBadge pricing={tool.pricing} />
                      </span>
                      {partner ? (
                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Link2 aria-hidden className="size-3.5 text-lime" />
                          combina con {partner.name}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <span className="max-sm:hidden">
                    <PricingBadge pricing={tool.pricing} />
                  </span>
                  <button
                    type="button"
                    aria-expanded={open === index}
                    aria-controls={`cambiar-${index}`}
                    aria-label={`Cambiar ${tool.name}`}
                    title="Cambiar por otra"
                    onClick={() => setOpen(open === index ? null : index)}
                    disabled={alternatives.length < 2}
                    className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30 aria-expanded:bg-muted aria-expanded:text-lime max-sm:size-10"
                  >
                    <ArrowLeftRight aria-hidden className="size-4" />
                  </button>
                </div>

                {open === index ? (
                  <div
                    id={`cambiar-${index}`}
                    role="group"
                    aria-label={`Alternativas a ${tool.name}`}
                    className="mt-3 flex flex-wrap gap-1.5 pl-15"
                  >
                    {alternatives.map((other) => {
                      const current = other.slug === tool.slug

                      return (
                        <Chip
                          key={other.slug}
                          pressed={current}
                          onClick={() => swap(index, other.slug)}
                          className="pl-1"
                        >
                          <ToolMark
                            tool={other}
                            className="size-6 rounded-full text-[0.625rem]"
                          />
                          {other.name}
                          {current ? <Check aria-hidden /> : null}
                        </Chip>
                      )
                    })}
                  </div>
                ) : null}
              </li>
            )
          })}
        </ol>

        {/* Resumen en celdas: precio, nivel y la acción de copiar. */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-background/40 p-4">
            <p className="text-xs text-muted-foreground">Precio</p>
            <p className="mt-2 font-mono text-sm tabular-nums">
              {pricingCounts.map(({ pricing, count }, position) => (
                <span key={pricing}>
                  {position > 0 ? (
                    <span className="text-muted-foreground"> · </span>
                  ) : null}
                  <span
                    className={cn("whitespace-nowrap", PRICING_TEXT[pricing])}
                  >
                    {count} {PRICING_LABELS[pricing].toLowerCase()}
                  </span>
                </span>
              ))}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/40 p-4">
            <p className="text-xs text-muted-foreground">Nivel</p>
            <p className="mt-2 flex items-center gap-2 font-mono text-sm">
              <span aria-hidden className="flex gap-0.5">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={cn(
                      "h-3 w-1.5 rounded-full",
                      step <= LEVEL_STEPS[level]
                        ? "bg-lime"
                        : "bg-foreground/20"
                    )}
                  />
                ))}
              </span>
              {LEVEL_LABELS[level]}
            </p>
          </div>
          <CopyButton
            text={stack.map((tool) => tool.name).join(" + ")}
            label="Copiar stack"
            announce="Stack copiado al portapapeles"
            className="col-span-2 flex min-h-14 items-center justify-center gap-2 rounded-xl bg-lime p-4 font-heading text-[0.9375rem] font-bold text-primary-foreground transition-[background-color] hover:bg-[color-mix(in_oklch,var(--lime),white_15%)] sm:col-span-1 [&_svg]:text-primary-foreground!"
          />
        </div>
      </section>
    </div>
  )
}
