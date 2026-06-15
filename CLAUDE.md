# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (Next.js)
npm run build      # Production build
npm run start      # Serve production build
npm run lint       # ESLint (eslint-config-next)
npm run typecheck  # tsc --noEmit
npm run format     # Prettier write across **/*.{ts,tsx}
```

There is no test runner configured. `lint` and `typecheck` are the verification gates.

Add shadcn/ui components with `npx shadcn@latest add <name>` — they land in `components/ui/`.

## Critical: this is Next.js 16, not the version you know

Per `AGENTS.md`, this Next.js version has breaking API/convention/file-structure changes from older releases. **Read the relevant guide in `node_modules/next/dist/docs/` before writing routing, data-fetching, or config code**, and heed deprecation notices rather than relying on memory. Stack is also bleeding-edge: React 19.2, Tailwind CSS v4 (CSS-first config), shadcn v4.

## Architecture

App Router project (`app/`) for a Gospel-artist editorial marketing site. Currently a fresh template — `app/page.tsx` is placeholder content.

- **Path alias:** `@/*` maps to repo root, so `@/components`, `@/lib/utils`, `@/hooks` (see `tsconfig.json` + `components.json` aliases).
- **Styling:** Tailwind v4 configured entirely in `app/globals.css` (no `tailwind.config`). Theme tokens are CSS variables in `oklch()` under `:root`/`.dark`, wired to Tailwind via the `@theme inline` block. shadcn style is `radix-nova`, base color `neutral`.
- **Theming:** `next-themes` via `components/theme-provider.tsx`, mounted in `app/layout.tsx`. Dark mode uses the `.dark` class (`@custom-variant dark`). Pressing `d` toggles dark mode in the template page.
- **Fonts:** loaded in `app/layout.tsx` via `next/font/google`, exposed as `--font-sans` (Inter) and `--font-mono` (Geist Mono).
- **`cn()`** in `lib/utils.ts` (clsx + tailwind-merge) is the standard class-merging helper.

## Design system (DESIGN.md)

`DESIGN.md` defines the **"Divine Editorial"** brand and is the source of truth for all UI work — read it before building pages or components. Key constraints:

- High-fashion editorial aesthetic: rich black (`#131313`) surfaces, white primary, gold (`#e9c349`) as a sparing "Divine Accent" only.
- Type pairing: **Playfair Display** (headlines, massive scale), **Raleway** (body/subheads), **Space Mono** (captions/metadata via `label-caps`). Note these are not yet the fonts wired into `layout.tsx` — add them when implementing the design.
- Layout: 12-col desktop / 4-col mobile grid, deep section padding (160px+), generous margins, intentional asymmetry and text-over-image overlap.
- Depth via tonal layering and subtle glassmorphism, not shadows. Thin gold/grey borders. `rounded` default 8px; `rounded-lg`/`-xl` for featured imagery.
- The file's frontmatter holds the full color / typography / spacing token tables; mirror those values when adding Tailwind theme variables.
