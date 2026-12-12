"use client"

import { Check, Copy } from "lucide-react"

import { useCopy } from "@/hooks/use-copy"
import { cn } from "@/lib/utils"

/** Botón de copiar con confirmación visible y anunciada a lectores de pantalla. */
export function CopyButton({
  text,
  label,
  copiedLabel = "Copiado",
  announce,
  iconOnly = false,
  className,
}: {
  text: string
  label: string
  copiedLabel?: string
  announce: string
  iconOnly?: boolean
  className?: string
}) {
  const { copied, copy } = useCopy()
  const Icon = copied ? Check : Copy

  return (
    <>
      <button
        type="button"
        onClick={() => copy(text)}
        aria-label={iconOnly ? (copied ? copiedLabel : label) : undefined}
        className={className}
      >
        <Icon aria-hidden className={cn("size-3.5", copied && "text-lime")} />
        {iconOnly ? null : copied ? copiedLabel : label}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? announce : ""}
      </span>
    </>
  )
}
