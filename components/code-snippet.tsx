import { CopyButton } from "@/components/copy-button"

export function CodeSnippet({ code }: { code: string }) {
  return (
    <div className="flex items-center rounded-lg border border-border bg-background/70">
      <pre className="min-w-0 flex-1 py-2.5 pr-2 pl-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground/90">
        {/* Salta de línea entre palabras; solo parte un token si no cabe entero. */}
        <code className="flex gap-2">
          <span aria-hidden className="text-lime select-none">
            $
          </span>
          <span className="min-w-0 [overflow-wrap:anywhere]">{code}</span>
        </code>
      </pre>
      <CopyButton
        text={code}
        label="Copiar comando"
        announce="Comando copiado al portapapeles"
        iconOnly
        className="mr-1.5 flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground max-sm:size-10"
      />
    </div>
  )
}
