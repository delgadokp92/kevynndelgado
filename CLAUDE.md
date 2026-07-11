# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ Not the Next.js you know

This project pins `next@^16.2.9` — a version well past this model's training data. APIs,
conventions, and file structure may differ from what you'd otherwise assume. **Before writing
any Next.js code, read the relevant guide in `node_modules/next/dist/docs/`** (organized as
`01-app/`, `02-pages/`, `03-architecture/`, `04-community/`) and heed any deprecation notices
found there.

## Commands

Run from this directory (`kevynndelgado/`), not the repo root — the repo root is not a git
repository; this folder is.

```bash
npm run dev     # start dev server (localhost:3000)
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint (flat config, eslint.config.mjs)
```

There is no test suite configured in this project.

## Architecture

Next.js App Router site (`src/app`) with content managed through **Keystatic** in local mode.

- **Route groups**: `src/app/(site)/*` are the public pages (home, about, cv, contact, projects,
  publications, research), each wrapped by `src/app/(site)/layout.tsx` (Navbar + Footer). The
  `src/app/keystatic/*` route is the Keystatic admin UI and is siloed from that chrome.
- **Content-as-data**: Keystatic collections are defined in `keystatic.config.ts` at the repo
  root (three collections: `publications`, `research`, `projects`). Each collection stores one
  JSON file per entry under `content/<collection>/*.json` (see `content/publications/*.json` for
  the shape). Storage `kind: "local"` means these JSON files are committed directly to the repo
  and read at build/request time — there is no external CMS or database. Only `content/publications/`
  currently has entries; `research` and `projects` are defined but empty.
- **Reading content in pages**: server components call `createReader(process.cwd(), keystaticConfig)`
  from `@keystatic/core/reader` and then `reader.collections.<name>.all()` to get entries, e.g.
  `src/app/(site)/publications/page.tsx`. Sorting/derived stats (counts by type, etc.) are computed
  in the page component itself, not stored in the JSON.
- **Editing content**: the Keystatic admin UI (`src/app/keystatic/[[...params]]/page.tsx` +
  `src/app/api/keystatic/[...params]/route.ts`) lets you edit these JSON files through a UI in
  development. Both the admin page and its API route explicitly `notFound()` when
  `NODE_ENV === "production"` — Keystatic editing only works locally; production is read-only.
  `KEYSTATIC_SECRET` env var backs the route handler (falls back to a hardcoded dev secret).
- **Shared UI primitives**: `PageContainer` (page shell/background) and `PageHeader`
  (eyebrow/title/description block) are used by every `(site)` page for consistent layout: compose
  new pages from these rather than rebuilding the shell.
- **Styling**: Tailwind CSS v4 (via `@tailwindcss/postcss`), no separate Tailwind config file —
  configuration is CSS-based in `src/app/globals.css`. Dark theme (`neutral-950` background) with
  translucent white borders/backgrounds (`border-white/10`, `bg-white/[0.03]`) as the recurring
  card style.
- `src/components/SiteChrome.tsx` (pathname-based Navbar/Footer toggle for non-`/keystatic`
  routes) is currently unused — the same chrome logic is instead applied via the `(site)` route
  group's own layout.

## Repo layout note

The git repository root is this `kevynndelgado/` folder, not its parent directory. The parent
directory (`D:\Projects\kevynndelgado-website`) also contains unrelated sibling folders/files
(personal `.docx` documents, a `kevynndelgado-broken20260616` folder) that are outside this repo
and outside the scope of this project.
