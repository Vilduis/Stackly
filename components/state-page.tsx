import { PageHeader } from "@/components/page-header"

/** Plantilla compartida de 404 y error: título, explicación y salidas. */
export function StatePage({
  code,
  title,
  description,
  children,
}: {
  code: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <main className="atmosphere">
      <div className="container-page py-24 sm:py-32">
        <p className="font-mono text-sm text-lime">{code}</p>
        <PageHeader title={title} description={description} className="mt-4">
          <div className="mt-9 flex flex-wrap gap-2.5">{children}</div>
        </PageHeader>
      </div>
    </main>
  )
}
