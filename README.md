# Stackly

Catálogo en español de 51 herramientas para crear páginas web, en 9 categorías.
Cada ficha explica qué hace la herramienta, cuándo usarla y cuándo evitarla, su
precio y el nivel que pide. Pensado para quien empieza en desarrollo web.

## Páginas

- **Inicio** (`/`): propone un stack completo según lo que vas a construir.
- **Catálogo** (`/catalogo`, `/catalogo/[categoria]`): buscador, categorías,
  filtros de nivel y precio, y casillas para comparar.
- **Comparar** (`/comparar?a=&b=`): dos herramientas cara a cara.
- **Ficha** (`/t/[slug]`): detalle de cada herramienta y cómo empezar.

## Tecnologías

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui sobre
Base UI, lucide-react y simple-icons. Solo tema oscuro. Los datos viven en
`content/tools.json`, sin base de datos ni API.

## Empezar

```bash
pnpm install
pnpm dev
```

Scripts: `dev`, `build`, `start`, `lint`, `format` y `typecheck`.

Define `NEXT_PUBLIC_SITE_URL` para que los enlaces canónicos y las imágenes
sociales apunten al dominio real (en Vercel se deduce del despliegue).
