"use client"

import Link from "next/link"
import { ArrowLeft, RotateCcw } from "lucide-react"

import { StatePage } from "@/components/state-page"
import { Button, buttonVariants } from "@/components/ui/button"

export default function Error({ reset }: { reset: () => void }) {
  return (
    <StatePage
      code="Error"
      title="No hemos podido cargar esta página"
      description="Ha fallado algo al prepararla. Vuelve a intentarlo; si sigue sin cargar, empieza de nuevo desde las categorías."
    >
      <Button size="lg" onClick={reset}>
        <RotateCcw aria-hidden />
        Reintentar
      </Button>
      <Link
        href="/#categorias"
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        <ArrowLeft aria-hidden />
        Ver categorías
      </Link>
    </StatePage>
  )
}
