import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import { NAV_LINKS } from "@/lib/links"

export function SiteFooter() {
  return (
    <footer className="container-page mt-28">
      <div className="flex flex-col gap-5 border-t border-border py-8 md:flex-row md:items-center md:gap-8">
        <BrandMark glyph={false} className="text-lg" />
        <p className="text-sm text-pretty text-muted-foreground md:mr-auto">
          © {new Date().getFullYear()} Stackly · Los enlaces llevan solo a las
          webs oficiales de cada herramienta.
        </p>
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-10 items-center rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
