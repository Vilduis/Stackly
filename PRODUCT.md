# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas hispanohablantes que empiezan en desarrollo web (principiantes y juniors). Saben qué quieren construir —una app con usuarios, un blog, una landing— pero no con qué herramientas, y necesitan que alguien les diga qué elegir, cuándo conviene y cuándo no.

## Product Purpose

Stackly es un catálogo en español de 51 herramientas para crear páginas web, en 9 categorías (frontend, backend, bases de datos, deploy, componentes UI, estilos, animaciones, iconos, inspiración). Cada ficha explica qué hace la herramienta, cuándo usarla y cuándo evitarla, su precio (gratis, freemium, de pago), el nivel que pide y cómo empezar. El éxito es que el visitante salga con un stack elegido y entienda por qué.

## Positioning

No es un directorio de enlaces: cada herramienta trae criterio explícito ("úsalo si" / "evítalo si"), y el planificador propone un stack completo a partir de lo que vas a construir. Todo en español y solo con enlaces a webs oficiales.

## Operating Context

- Inicio: buscador, planificador de stack por tipo de proyecto ("¿Qué vas a construir?") y las 9 categorías.
- Categoría (`/c/[slug]`): herramientas filtrables por nivel, precio y etiquetas.
- Herramienta (`/t/[slug]`): descripción, enlaces oficiales, pasos para empezar con código copiable, úsalo/evítalo, combinaciones y alternativas.
- Buscar (`/buscar`): búsqueda sin acentos ni mayúsculas, combinable con filtros.
- Comparar (`/comparar`): dos herramientas lado a lado.

## Capabilities and Constraints

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui sobre Base UI, lucide-react, simple-icons, next/og.
- Contenido estático en `content/tools.json`; sin base de datos ni API; todo se genera en el build.
- Un solo tema (oscuro); no hay modo claro.

## Evidence on Hand

- `content/tools.json`: 51 fichas reales con descripción, pasos, úsalo/evítalo y combinaciones.
- Logos de herramientas vía simple-icons.
- No hay testimonios, cifras de usuarios ni prensa: no inventarlos.

## Product Principles

1. Criterio antes que cantidad: decir cuándo sí y cuándo no vale más que listar más herramientas.
2. Una decisión a la vez: el visitante avanza por categorías y por stack, sin abrumarse.
3. Sin letra pequeña: precio y nivel siempre visibles; solo enlaces oficiales.
4. Español claro para quien empieza: sin jerga innecesaria.

## Accessibility & Inclusion

WCAG 2.2 AA. Público principiante: navegación por teclado completa, foco visible, respeto de `prefers-reduced-motion`.
