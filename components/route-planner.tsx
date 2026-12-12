"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowLeftRight, Check, RotateCcw } from "lucide-react"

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

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-5">
      <fieldset className="grid content-start gap-2.5">
        <legend className="sr-only">Tipo de proyecto</legend>
        {ROUTE_PRESETS.map((item) => (
          <label
            key={item.id}
            className="group flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-5 transition-colors hover:border-input hover:bg-muted has-checked:border-lime has-checked:bg-lime has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-lime"
          >
            <input
              type="radio"
              name="proyecto"
              value={item.id}
              checked={item.id === presetId}
              onChange={() => choose(item.id)}
              className="sr-only"
            />
            <span className="flex-1 font-heading text-[0.9375rem] font-semibold">
              {item.name}
            </span>
            <span className="font-mono text-[0.6875rem] text-muted-foreground group-has-checked:text-primary-foreground/75">
              {LEVEL_LABELS[topLevel(resolve(item.stations))]}
            </span>
          </label>
        ))}
      </fieldset>

      <section
        aria-label={`Stack recomendado: ${preset.name}`}
        className="surface p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">
              Stack recomendado · {preset.name}
            </p>
            <p className="mt-1.5 text-sm text-pretty text-foreground/85">
              {preset.summary}
            </p>
          </div>
          <CopyButton
            text={stack.map((tool) => tool.name).join(" + ")}
            label="Copiar stack"
            announce="Stack copiado al portapapeles"
            className={cn(buttonVariants({ size: "sm" }), "h-9 px-4")}
          />
        </div>

        <ol key={presetId} className="mt-5 border-t border-border">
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
                className="stack-row border-b border-border py-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="label-mono text-muted-foreground">
                      {getCategory(tool.category)?.name}
                      {partner ? (
                        <span className="ml-2 font-sans text-xs tracking-normal text-muted-foreground/80 normal-case max-sm:hidden">
                          · combina con {partner.name}
                        </span>
                      ) : null}
                    </p>
                    <Link
                      href={toolHref(tool.slug)}
                      className="mt-1 block truncate rounded-sm font-heading text-xl font-bold tracking-tight decoration-lime underline-offset-4 hover:underline"
                    >
                      {tool.name}
                    </Link>
                  </div>
                  <PricingBadge pricing={tool.pricing} />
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
                    className="mt-3 flex flex-wrap gap-1.5"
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

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="flex-1 font-mono text-xs text-lime tabular-nums">
            {PRICINGS.map((pricing) => ({
              pricing,
              count: stack.filter((tool) => tool.pricing === pricing).length,
            }))
              .filter((item) => item.count > 0)
              .map(
                ({ pricing, count }) =>
                  `${count} ${PRICING_LABELS[pricing].toLowerCase()}`
              )
              .join(" · ")}{" "}
            · nivel {LEVEL_LABELS[topLevel(stack)].toLowerCase()}
          </p>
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
      </section>
    </div>
  )
}
