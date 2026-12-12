import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import { CATEGORIES } from "@/lib/categories"
import { categoryHref, compareHref, searchHref } from "@/lib/links"

const EXPLORE = [
  { href: "/", label: "Inicio" },
  { href: "/#armar", label: "Armar mi stack" },
  { href: compareHref(), label: "Comparar herramientas" },
  { href: searchHref(), label: "Buscar con filtros" },
]

const footerLink =
  "rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground"

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string
  links: { href: string; label: string }[]
  className?: string
}) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-4 grid gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={footerLink}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function SiteFooter() {
  return (
    <footer className="container-page mt-28">
      <div className="grid gap-10 border-t border-border py-12 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-16">
        <div className="max-w-sm">
          <BrandMark glyph={false} className="text-lg" />
          <p className="mt-3 text-sm text-pretty text-muted-foreground">
            Los enlaces llevan a las webs oficiales de cada herramienta. Hecho
            con Next.js, Tailwind CSS y shadcn/ui.
          </p>
        </div>
        <FooterColumn title="Explorar" links={EXPLORE} />
        <FooterColumn
          title="Categorías"
          links={CATEGORIES.map((category) => ({
            href: categoryHref(category.slug),
            label: category.name,
          }))}
          className="[&_ul]:grid-cols-2 [&_ul]:gap-x-8"
        />
      </div>
    </footer>
  )
}
