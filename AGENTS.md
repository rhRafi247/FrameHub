<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# FrameHub

Next.js 16 (App Router) app for discovering/booking production studios. Single package, npm, no monorepo, no env vars, no tests, no CI.

## Commands

- `npm run dev` — dev server (rewrites the managed block above; commit it)
- `npm run lint` — eslint flat config (`eslint-config-next`)
- `npm run typecheck` — `tsc --noEmit`; passes, but only checks `.ts/.tsx` — `.jsx` files are never typechecked
- `npm run format` — prettier, but the glob is only `**/*.{ts,tsx}`; most components are `.jsx`, so format those manually: `npx prettier --write <file>`
- Verification order: `npm run lint` → `npm run typecheck` (there is no test command)

## Data flow (read this before touching pages)

- External backend `http://localhost:5000/studio/` (NOT in this repo, URL hardcoded — no env config). `app/explore-studios/page.jsx` and `app/explore-studios/[stdioId]/page.jsx` fetch it server-side with `cache: "no-store"`; if it's down they render an empty list / 404 instead of crashing. Run that API on port 5000 to see real data.
- Homepage `components/FeaturedSpaces.jsx` uses hardcoded dummy data; `components/AddStudioForm.jsx` only validates and `console.log`s (no API integration); `app/booking-list` is a stub.
- Ratings on the detail page come from `lib/studioStats.js` (`demoStats`) because the API has no rating fields.

## Conventions

- Mixed JS/TS by design: pages/components mostly `.jsx`, a few `.tsx` (`allowJs`, `strict`). Don't rename files wholesale.
- Path alias `@/*` → repo root (tsconfig `paths`).
- Tailwind CSS **v4** — no tailwind.config; CSS-first config in `app/globals.css` via `@tailwindcss/postcss`.
- shadcn/ui (`components.json`, style `base-nova`): add components with `npx shadcn@latest add <name>` → `components/ui/`. `cn` is re-exported from the `cn` package in `lib/utils.ts` (not cva-based).
- Prettier: no semicolons, double quotes, LF, `prettier-plugin-tailwindcss` sorts classes (`.prettierrc`). Some existing files still have semis — formatting will normalize them.
- `next/image` remote hosts are allowlisted in `next.config.ts` (only `images.unsplash.com/photo-**`); new image domains need a config entry.
- HeroUI (`@heroui/react`) is used only in `app/sign-up/page.jsx`.
