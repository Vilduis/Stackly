import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import { NavLinks } from "@/components/nav-links"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-bar">
        <a
          href="#contenido"
          className={cn(
            buttonVariants({ variant: "secondary", size: "sm" }),
            "absolute top-4 left-4 z-10 -translate-y-20 focus-visible:translate-y-0"
          )}
        >
          Saltar al contenido
        </a>
        <div className="container-page flex h-(--header-height) items-center gap-2">
          <BrandMark className="mr-auto" />

          <nav aria-label="Principal">
            <NavLinks className="flex items-center max-sm:[&>li:not(:nth-child(2))]:hidden" />
          </nav>

          <Link
            href="/#armar"
            className={cn(
              buttonVariants(),
              "ml-1 max-sm:h-9 max-sm:px-3.5 sm:ml-2"
            )}
          >
            Armar mi stack
          </Link>
        </div>
      </div>
    </header>
  )
}
