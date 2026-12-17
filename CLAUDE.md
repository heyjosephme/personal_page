# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This project uses **pnpm** as the package manager (Node 26, pinned via `mise.toml`). All commands should be run with `pnpm`:

- `pnpm install` - Install dependencies
- `pnpm dev` - Start development server at `localhost:4321`
- `pnpm build` - Build production site to `./dist/`
- `pnpm preview` - Build, then preview the production build locally (`astro preview` via the Cloudflare adapter)
- `pnpm deploy` - Build and deploy to Cloudflare Workers (`wrangler deploy`)
- `pnpm cf-typegen` - Generate Cloudflare Workers types (`wrangler types`)
- `pnpm lint` / `pnpm format` - Lint / format with Biome (`pnpm lint:ci` for CI)
- `pnpm astro check` - Astro + TypeScript diagnostics
- `node --test tests/*.test.mjs` - i18n and NeoDB tests (no package script)

> `dev`, `build`, and `preview` first run `scripts/generate-version.js`, which writes the current git commit to `src/version.ts` (gitignored; shown in the footer).

## Architecture Overview

This is an **Astro-based portfolio/blog site** deployed to **Cloudflare Workers** (static assets + SSR).

### Tech Stack
- **Astro 7** with React integration (`@astrojs/react`)
- **React 19** with JSX runtime
- **TailwindCSS 4** for styling (Vite plugin)
- **shadcn/ui** components (New York style)
- **TypeScript** with strict configuration
- **Biome** for linting and formatting
- **Cloudflare Workers** (static assets) for deployment via `@astrojs/cloudflare`
- **Content collections** for blog and pages

### Key Architecture Patterns

1. **Hybrid Rendering**: Astro pages (`.astro`) for static content, React components (`.tsx`) for interactive UI
   - Route files in `src/pages/` are thin: they pick a locale and render a shared template from `src/views/` (e.g. `src/pages/index.astro` → `src/views/Home.astro`, which renders `Hero`, recent posts, and `src/LandingPage.tsx`)
   - React islands hydrate via `client:*` directives

2. **Content Management**:
   - Collections defined in `src/content.config.ts` with Zod schemas + glob loaders
   - `blog` (`src/content/blog/`), `pages` (`src/content/pages/`)
   - Drafts (`draft: true`) render in `pnpm dev` but are left out of production pages, RSS, and OG images. Translations live in `src/content/blog/{ja,zh-cn}/` and share a `translationKey`. Until a locale has a published post, the hero's first link goes to `/now` instead of the blog (`hasPosts` in `src/views/Home.astro`)
   - Section flags in `src/config/features.ts` show Sponsor in local dev only; a flag controls the section's nav and footer links, routes, and sitemap entries
   - `/reading` (all three locales, `src/views/Reading.astro`) shows books from NeoDB (`src/lib/neodb.ts`), fetched on the Worker and cached for an hour via the Cache API (`src/lib/reading-list.ts`). It needs `NEODB_TOKEN`: in `.dev.vars` locally, `wrangler secret put NEODB_TOKEN` in production. Only public marks are shown

3. **Component Structure**:
   - `src/components/` - React components for interactive features
   - `src/components/ui/` - shadcn/ui components
   - `src/layouts/` - Astro layout templates

4. **Styling System**:
   - TailwindCSS 4 with Vite plugin integration
   - CSS variables for theming (`src/styles/global.css`)
   - shadcn/ui component system with "new-york" style

5. **Path Aliases**:
   - `@/*` maps to `src/*` (configured in `tsconfig.json` and `components.json`)

6. **Internationalization** (Astro built-in i18n; details in `README.md`):
   - English at `/`, Japanese at `/ja/`, Simplified Chinese at `/zh-cn/`; `src/pages/[locale]/` holds the `ja` and `zh-cn` routes
   - UI strings live in `src/i18n/ui.ts` (every key must exist in all three locales, which `tests/i18n.test.mjs` checks); About, Contact, and homepage services copy in `src/i18n/about.ts`, `src/i18n/contact.ts`, and `src/i18n/services.ts`; the homepage "What I'm building" projects, with their per-locale copy, in `src/data/projects.ts`; translated pages in `src/content/pages/{ja,zh-cn}/` with `lang` and `translationKey` frontmatter
   - Change copy in all three locales together. The self-description spans `src/i18n/ui.ts` (hero, site title, meta descriptions), `src/i18n/about.ts`, and the JSON-LD `jobTitle` in `src/components/StructuredData.astro`

### Important Configuration Details

- **Cloudflare Workers**: Uses the `@astrojs/cloudflare` adapter (v14+) with `output: "server"`, deployed as a Worker with static assets. See `wrangler.jsonc` (`main: "@astrojs/cloudflare/entrypoints/server"`, assets served from `dist/client`).
- **workerd dev SSR**: As of adapter v14, `astro dev` runs SSR inside Cloudflare's `workerd` runtime (not Node), so local dev mirrors production. `astro dev` also runs as a managed daemon — use `astro dev stop | status | logs`.
- **React island cold-start (important gotcha)**: In the `workerd` dev SSR environment, Vite's dependency optimizer can split React across separate optimize passes and reload the worker mid-render, producing a first-request "Invalid hook call" / `Cannot read properties of null (reading 'useState')` error and a blank page that only resolves on refresh. To prevent this, `astro.config.mjs` pre-bundles React **and every React-island dependency** via `vite.optimizeDeps.include`. **When you add a new React island library, add it to that list**, otherwise the cold-start blank page can return.
- **Don't build while the dev server is running (important gotcha)**: `astro build` (so also `pnpm preview` and `pnpm deploy`) rewrites Vite's client dependency cache, `node_modules/.vite/deps`, with production React. A dev server that's already running keeps serving that cache while compiling components for development, so every hydrated island (Navbar, Footer, …) throws `_jsxDEV is not a function` and React unmounts it: the header and footer flash and then disappear, in dev only. Production builds are unaffected. To recover, restart the dev server (`astro dev stop`, then `pnpm dev`); Vite re-optimizes on start. The dev daemon is shared, so check `astro dev status` before building, and don't stop a dev server you didn't start without saying so.
- **Icons and share images**: the favicon set (`public/favicon/`, plus `public/favicon.ico` at the root) and the default share image (`public/og-image.png`, 1200×630) are static files built from a Blackletter J; regenerate them as a set. Blog posts get per-post OG images at build time from `src/pages/og/blog/[...slug].ts` (astro-og-canvas).
- **Images**: `imageService: "compile"` is set on the adapter to keep compile-time image optimization (pre-v14 behavior), so `astro:assets` works without a Cloudflare Images (`IMAGES`) binding.
- **Site URL**: `https://heyjoseph.me` (configured in `astro.config.mjs`).

### Development Workflow

1. **Local Development**: `pnpm dev` for hot reloading (dev SSR runs in workerd)
2. **Content Creation**: Add Markdown to the relevant collection under `src/content/`, following its schema in `src/content.config.ts`
3. **Component Development**: Follow existing patterns in `src/components/`; register any new React-island dependency in `optimizeDeps.include` (see above)
4. **Testing**: `node --test tests/*.test.mjs` and `pnpm lint:ci`; `pnpm preview` to test the production build locally (stop `pnpm dev` first, see above)
5. **Deployment**: `pnpm deploy` builds and deploys to Cloudflare Workers

### File Structure Highlights
```
src/
├── components/        # React components (+ ui/ for shadcn)
├── config/            # Feature flags (features.ts), Giscus config
├── content/           # Content collections (blog, pages); pages/{ja,zh-cn}/ for translations
├── content.config.ts  # Collection schemas (Zod + glob loaders)
├── data/              # projects.ts: homepage projects, one entry each with per-locale copy
├── i18n/              # Locale config and UI/About/Contact strings (en, ja, zh-cn)
├── layouts/           # Astro layout templates
├── lib/               # Blog, SEO, NeoDB, and general helpers
├── pages/             # Thin route files ([locale]/ for ja and zh-cn)
├── styles/            # Global styles
├── views/             # Shared page templates rendered by the routes
└── LandingPage.tsx    # Home contact section
```
