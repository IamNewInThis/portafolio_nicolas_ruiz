# Portafolio Nicolás Ruiz

Portafolio personal construido con **Astro** + **Tailwind CSS v4** (pnpm). Migración en curso desde la versión anterior en Create React App (respaldada en `legacy/`).

## Comandos

- `pnpm dev` — servidor de desarrollo en `localhost:4321`
- `pnpm build` — build de producción en `dist/`
- `pnpm preview` — previsualiza el build localmente
- `pnpm check` — type-check con `astro check` (si se queda sin memoria: `NODE_OPTIONS="--max-old-space-size=4096"`)
- `pnpm astro add <integración>` — agrega integraciones de Astro

Nota: pnpm se instaló a nivel de usuario (`~/.local/share/pnpm`); si el comando no aparece, exporta `PATH="$HOME/.local/share/pnpm/bin:$PATH"`.

## Estructura

- `src/pages/index.astro` — portada (secciones: hero, métricas, proyectos, enfoque, stack, contacto).
- `src/pages/proyectos/[slug].astro` — página de detalle por proyecto.
- `src/data/cases.ts` — única fuente de datos de los proyectos destacados (Forja, Lumi, Picada App, Nómina chilena en Odoo y PetCholito). Los contenidos se mantienen separados de los componentes.
- `src/data/site.ts` — enlaces, métricas y stack agrupado por dominio.
- `src/styles/global.css` — tema del diseño "Technical Archive" (tokens de color, tipografía y espaciado vía `@theme` de Tailwind v4, además de clases de componente). El nombre de cada token genera utilidades (p.ej. `--color-background` → `bg-background`, `--text-display-lg` → `text-display-lg`).
- `Diseño Portafolio/inicio_v2/` — diseño de referencia: `DESIGN.md` (sistema) y `code.html` (mockup estático de la portada).
- `legacy/` — versión anterior en Create React App (no forma parte del build).

## Convenciones

- Sitio en español (`<html lang="es">`). No mezclar etiquetas EN/ES.
- Todo el contenido de proyectos se mantiene en `src/data/cases.ts`; no duplicar datos en componentes.
- Forja, Lumi, Picada App, Nómina chilena en Odoo y PetCholito usan portadas locales; las portadas compuestas parten de capturas reales o anonimizadas de cada producto.

## Despliegue en Vercel

- El proyecto está preparado para desplegarse como sitio estático en Vercel.
- Cuando Vercel asigne el dominio definitivo, agregarlo como `site` en `astro.config.mjs` para generar canonical y metadatos absolutos.
