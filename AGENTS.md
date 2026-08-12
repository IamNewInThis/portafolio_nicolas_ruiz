# AGENTS.md

Personal portfolio (Nicolás Ruiz) rebuilt with **Astro 7 + Tailwind CSS v4**, managed with **pnpm 11**. The old Create React App version is preserved under `legacy/` (not part of the build). Site content is Spanish-only.

## Commands

- `pnpm dev` — dev server on `localhost:4321`
- `pnpm build` — production build to `dist/` (this is the verification step; Astro runs its own type-gen)
- `pnpm check` — `astro check` type-check. Can OOM on this machine: run with `NODE_OPTIONS="--max-old-space-size=4096"`.
- `pnpm preview` — preview the built site
- `pnpm astro add <x>` — add Astro integrations

Gotchas:
- pnpm is installed per-user (`~/.local/share/pnpm/bin`). If `pnpm` is not on PATH, run `export PATH="$HOME/.local/share/pnpm/bin:$PATH"` first.
- pnpm 11 blocks dependency build scripts; approved list lives in `pnpm-workspace.yaml` (`onlyBuiltDependencies`). New native deps may require `pnpm approve-builds` (or `--all`). The `pnpm` field in `package.json` is ignored.
- `typescript` is pinned to 6.x: `astro check` breaks with TS 7 (native compiler lacks the required API). Don't bump it.
- `tsconfig.json` excludes `legacy/` so `astro check` stays scoped to the Astro app.

## Architecture

- Single source of truth for projects: `src/data/cases.ts` (4 featured cases + `getCase`). Card and detail pages both render from this file — never duplicate project data in components.
- `src/data/site.ts` holds links, hero metrics, and grouped tech stack.
- Routes are static, generated from the data: home at `src/pages/index.astro`, case detail at `src/pages/casos/[slug].astro` (via `getStaticPaths`).
- The "Technical Archive" design system lives in `src/styles/global.css` as Tailwind v4 `@theme` tokens — each token maps to a utility (`--color-background` → `bg-background`, `--text-display-lg` → `text-display-lg`, `--spacing-gutter` → `px-gutter`). Component classes (`tech-card`, `nested-code`, `btn-primary-solid`) are in the `@layer components` block. To change colors/type, edit tokens there, not per-component.
- Design reference (source of truth for visuals): `Diseño Portafolio/inicio_v2/` — `DESIGN.md` (system) and `code.html` (static mockup). `code.html` uses the Tailwind Play CDN; don't copy that into the build.
- `astro.config.mjs` sets `site` (currently the GitHub Pages URL; Vercel domain TBD). `canonical` is derived from `Astro.site` in `Layout.astro`.

## Content & migration state

- Case detail fields (`problem`, `role`, `solution`, `results`) in `cases.ts` are empty pending approved content. The detail page shows a "en preparación" note when they're empty.
- Case visuals: Forja uses a remote mockup image; Lumi/BIM-IFC/Shopify use CSS-drawn diagrams. Swap the remote image for a local capture when available.
- Plan (in `~/documents/Obsidian/Personal/Profesional/portafolio.md`): after the featured cases, add secondary projects and a functional contact (mailto/service). Don't invest in legacy template visuals.
