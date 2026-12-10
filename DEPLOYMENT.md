# Deploying Quiet Shift

Everything that changes between "living under a subpath" and "living on its
own domain" is controlled by two environment variables, read once in
[`src/config/site.ts`](./src/config/site.ts):

| Variable          | Meaning                                   | Default        |
| ------------------ | ------------------------------------------ | -------------- |
| `SITE_URL`         | Root origin the site is served from        | `https://ledelab.group` |
| `SITE_BASE_PATH`   | Subpath the site is mounted under (`/` for a standalone domain) | `/quietshift` |

Every internal link, image path, favicon, canonical tag, OpenGraph URL and
JSON-LD URL in the codebase goes through `withBase()` / `absoluteUrl()` from
`site.ts` — never a hardcoded leading slash — so changing these two values
is enough to move the whole site.

## 1. Deploying under a subpath today

The site currently has no dedicated domain. Build it for whichever of these
you're using:

### `ledelab.group/quietshift` or `delahozborrego.com/quietshift`

```bash
SITE_URL=https://ledelab.group SITE_BASE_PATH=/quietshift npm run build
# or: SITE_URL=https://delahozborrego.com SITE_BASE_PATH=/quietshift npm run build
```

Deploy the contents of `dist/` into a `quietshift/` folder at the root of
that site's existing hosting (e.g. `public/quietshift/` or wherever static
assets are served from). The build does **not** nest its own output under a
`quietshift/` folder — `dist/index.html` etc. are meant to be copied into
that folder on the target host, since every link inside those files already
has `/quietshift/...` baked in.

### `quietshift.ledelab.group` (subdomain, root path)

```bash
SITE_URL=https://quietshift.ledelab.group SITE_BASE_PATH=/ npm run build
```

Point the subdomain's DNS/hosting at the contents of `dist/` directly (no
subfolder needed, since `SITE_BASE_PATH` is `/`).

### Hosting providers

The output in `dist/` is plain static HTML/CSS + one small JS file — it
works unmodified on any static host:

- **Cloudflare Pages** — connect the repo, set the build command to
  `npm run build` (with `SITE_URL`/`SITE_BASE_PATH` as build environment
  variables) and the output directory to `dist`.
- **Vercel** — same: framework preset "Astro", output directory `dist`,
  set the two env vars under Project Settings → Environment Variables.
- **GitHub Pages** — run `npm run build` in CI with the env vars set, then
  publish `dist/` to the `gh-pages` branch (e.g. via
  `peaceiris/actions-gh-pages`).

## 2. Migrating to the standalone domain later

Once `yourquietshift.com` is registered:

1. Rebuild with the standalone values:

   ```bash
   SITE_URL=https://yourquietshift.com SITE_BASE_PATH=/ npm run build
   ```

2. Deploy `dist/` to the new domain's host (any of the providers above).

3. On the **old** location (e.g. `ledelab.group/quietshift`), add a 301
   redirect to the new domain so existing links/search rankings carry over.
   Two common ways to do this:

   - **Cloudflare**: a Bulk Redirect or Page Rule —
     `ledelab.group/quietshift/*` → `301` → `https://yourquietshift.com/$1`.
   - **Static host without redirect rules** (e.g. plain GitHub Pages): drop
     a minimal `quietshift/index.html` at the old path with
     `<meta http-equiv="refresh" content="0; url=https://yourquietshift.com/">`
     and a `rel=canonical` pointing at the new URL, as a fallback for
     crawlers/browsers that don't respect server redirects.

4. Update the YouTube channel description/links and any other external
   references to point at the new domain.

No code changes are required for the migration itself — only the two env
vars at build time, plus the redirect step above.

## Content you still need to drop in

- **Book cover art** — `public/images/`:
  - `quiet-shift-v1-cover-en.jpg`
  - `quiet-shift-v1-jacket-en.jpg`
  - `quiet-shift-v1-cover-es.jpg`
  - `quiet-shift-v1-jacket-es.jpg`
  - `quiet-shift-og.jpg` (1200×630 OpenGraph/Twitter card image)

  Until these exist, the book section shows a drawn CSS/SVG fallback cover
  automatically — no broken images, no code changes needed when you add
  the real files.

- **YouTube episode URLs** — `season2Episodes` in `src/config/site.ts`:
  set each entry's `youtubeUrl`, `duration`, and flip `status` to `"live"`
  as episodes publish. An episode with `status: "live"` and a non-empty
  `youtubeUrl` shows a "Watch Episode →" link; everything else shows
  "Coming Soon".

- **Waitlist endpoint** — `book.waitlist.endpoint` in `src/config/site.ts`.
  Point it at a Formspree endpoint (`https://formspree.io/f/xxxxxxxx`),
  a Beehiiv embed/API endpoint, or a Resend-backed serverless function that
  accepts a JSON POST of `{ email, language }` and responds with a 2xx
  status. Until it's set, the form renders a disabled "Waitlist opening
  soon" state instead of a broken submit.

- **Contact email** — `brand.contactEmail` in `src/config/site.ts`.
