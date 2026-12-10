# Quiet Shift — website

The marketing site for **Quiet Shift** (YouTube channel `@yourquietshift` +
upcoming book series), created by **Leonardo De la Hoz** and published under
**LedeLab Press** (an imprint of LedeLab Group OÜ).

Built with [Astro](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com),
near-zero client JS, static output. One page (`/`) plus a `/privacy` route.

## Stack

- Astro 7 (static output, no server adapter)
- Tailwind CSS v4 via `@tailwindcss/vite` (CSS-first theme in `src/styles/global.css`)
- A single small TypeScript file (`src/scripts/main.ts`) handles the EN/ES
  toggle, mobile nav, book cover/jacket toggle, waitlist form submission,
  and scroll-reveal — no framework, no hydration.

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321/quietshift/
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Where everything lives

- **`src/config/site.ts`** — the single source of truth for deployment
  (`SITE_URL` / `SITE_BASE_PATH`), navigation, hero copy, the Season 2
  episode list, book metadata + waitlist endpoint, the 7-season arc,
  philosophy/author bios, and footer links. Every piece of bilingual (EN/ES)
  copy on the site lives here — edit this file, not the components, to
  change text.
- **`src/layouts/Layout.astro`** — `<head>` (SEO meta, OpenGraph/Twitter
  cards, JSON-LD, fonts, favicon) and the page skeleton (header/main/footer).
- **`src/components/`** — one component per section (`Hero`, `Episodes`,
  `BookSection`, `Seasons`, `Philosophy`, `Header`, `Footer`, `Divider`,
  `WaitlistForm`).
- **`src/pages/index.astro`** — assembles the homepage sections + the
  `Book` JSON-LD block.
- **`src/pages/privacy.astro`** — the privacy notice route.
- **`public/images/`** — drop book cover/jacket art here (see
  `public/images/README.md` for exact filenames). Until the files exist,
  the book section shows a drawn CSS/SVG fallback cover automatically.

## Bilingual content (EN/ES)

There's no routing split for language — every translatable string is
rendered once in each language as a pair of
`<span data-lang-content="en">…</span>` / `<span data-lang-content="es">…</span>`
elements. A tiny CSS rule in `global.css` hides whichever language doesn't
match `<html data-lang="…">`, and `main.ts` flips that attribute (plus
`localStorage`) when the EN | ES toggle in the header is clicked. English is
the default and works with JavaScript fully disabled.

## Waitlist form

`book.waitlist.endpoint` in `src/config/site.ts` is empty by default, which
renders a disabled "Waitlist opening soon" state. Set it to a real
Formspree / Beehiiv / Resend endpoint URL to activate the live form (see
`DEPLOYMENT.md`).

## Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for exact steps to deploy under a
subpath (`ledelab.group/quietshift`, `delahozborrego.com/quietshift`,
`quietshift.ledelab.group`) today, and to migrate to the standalone
`yourquietshift.com` domain later.
