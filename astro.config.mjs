// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { SITE_URL, SITE_BASE_PATH } from "./src/config/site.ts";

// SITE_URL and SITE_BASE_PATH are centralized in src/config/site.ts and read
// from the SITE_URL / SITE_BASE_PATH env vars. See DEPLOYMENT.md to move the
// site from a subpath (e.g. ledelab.group/quietshift) to a standalone domain.
export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE_PATH,
  trailingSlash: "ignore",
  vite: {
    plugins: [tailwindcss()],
  },
});
