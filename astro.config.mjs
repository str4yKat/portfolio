// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://str4ykat.vercel.app",
  i18n: {
    locales: ["en", "ja"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
});
