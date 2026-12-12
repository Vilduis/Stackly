"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { NAV_LINKS } from "@/lib/links"
import { cn } from "@/lib/utils"

/** Enlaces principales con aria-current en la página activa. */
export function NavLinks({
  className,
  linkClassName,
}: {
  className?: string
  linkClassName?: string
}) {
  const pathname = usePathname()

  return (
    <ul className={className}>
      {NAV_LINKS.map((link) => {
        // "Catálogo" sigue activo dentro de /catalogo/[categoria].
        const current =
          link.href === "/"
            ? pathname === "/"
            : pathname === link.href || pathname.startsWith(`${link.href}/`)

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center rounded-md px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:decoration-lime aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8",
                linkClassName
              )}
            >
              {link.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
