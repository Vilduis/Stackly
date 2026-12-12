"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ListFilter, X } from "lucide-react"

import { Button } from "@/components/ui/button"

/**
 * Menú de categorías en móvil: un <dialog> modal (atrapa el foco, Esc cierra)
 * que entra desde la izquierda y se puede cerrar deslizando, con scroll-snap.
 */
export function CatalogDrawer({
  current,
  children,
}: {
  current: string
  children: React.ReactNode
}) {
  const id = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)

  async function show() {
    const dialog = dialogRef.current
    const scroller = scrollerRef.current

    if (!dialog || !scroller) {
      return
    }

    dialog.showModal()

    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" })
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      )
    }

    scroller.scrollTo({ left: 0, behavior: "auto" })
  }

  function close() {
    const scroller = scrollerRef.current

    // El observer cierra el diálogo cuando el panel ha salido del todo.
    scroller?.scrollTo({ left: scroller.offsetWidth, behavior: "auto" })
  }

  useEffect(() => {
    const dialog = dialogRef.current
    const scroller = scrollerRef.current
    const sheet = sheetRef.current

    if (!dialog || !scroller || !sheet) {
      return
    }

    const visible = 1 / window.innerWidth
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)

        if (!entry || !dialog.open) {
          return
        }

        if (entry.intersectionRatio < visible) {
          dialog.close()
          setOpen(false)
        } else if (entry.intersectionRatio === 1) {
          setOpen(true)
        }
      },
      { root: dialog, threshold: [visible, 1] }
    )
    observer.observe(sheet)

    function onFade() {
      if (scroller && sheet) {
        dialog?.style.setProperty(
          "--drawer-backdrop",
          String(1 - scroller.scrollLeft / sheet.offsetWidth)
        )
      }
    }

    const fallback = !CSS.supports("animation-timeline: scroll()")

    if (fallback) {
      scroller.addEventListener("scroll", onFade)
    }

    return () => {
      observer.disconnect()
      scroller.removeEventListener("scroll", onFade)
    }
  }, [])

  return (
    <>
      <Button
        variant="outline"
        onClick={show}
        aria-expanded={open}
        aria-controls={id}
        className="h-11 min-w-0 justify-start gap-2 rounded-lg"
      >
        <ListFilter aria-hidden />
        <span className="truncate">{current}</span>
      </Button>

      <dialog
        ref={dialogRef}
        id={id}
        aria-label="Categorías"
        className="drawer"
        onClick={(event) => {
          const target = event.target as Element

          // Fuera del panel (el fondo oscuro) o al elegir un enlace: cerrar.
          if (!sheetRef.current?.contains(target) || target.closest("a")) {
            close()
          }
        }}
        onCancel={(event) => {
          if (event.cancelable) {
            event.preventDefault()
            close()
          }
        }}
      >
        <div ref={scrollerRef} className="drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Categorías del catálogo"
            className="drawer-sheet"
          >
            <div className="flex items-center justify-between px-3 pb-4">
              <p className="font-heading text-lg font-bold">Categorías</p>
              <Button
                variant="ghost"
                size="icon"
                onClick={close}
                aria-label="Cerrar menú"
                autoFocus
                className="size-10"
              >
                <X />
              </Button>
            </div>
            {children}
          </nav>
        </div>
      </dialog>
    </>
  )
}
