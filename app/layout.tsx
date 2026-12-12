import type { Metadata, Viewport } from "next"
import { Geist, Host_Grotesk, JetBrains_Mono } from "next/font/google"

import "./globals.css"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SITE_NAME } from "@/lib/metadata"
import { SITE_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

const fontSans = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontHeading = Host_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading",
})

const fontMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
})

const TITLE = "Stackly — Catálogo de herramientas para crear tu web"
const DESCRIPTION =
  "Catálogo de herramientas para crear páginas web, organizado por categorías: frontend, backend, bases de datos, componentes UI, estilos, iconos e inspiración."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Stackly",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "es_ES",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#120716",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn(
        "dark antialiased",
        fontSans.variable,
        fontHeading.variable,
        fontMono.variable
      )}
    >
      <body>
        <div className="flex min-h-svh flex-col">
          <SiteHeader />
          <div id="contenido" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </div>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
