import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

const DEFAULT_SITE_URL = "https://memphis-client-portal.vercel.app";

/**
 * Link previews (WhatsApp, Facebook...) need absolute URLs and never run the app's JavaScript, so the
 * address is written into index.html at build time. Replaces %SITE_URL% with VITE_SITE_URL.
 */
const siteUrlPlugin = (siteUrl: string): Plugin => ({
  name: "site-url-in-html",
  transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl),
});

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl)],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  };
});
