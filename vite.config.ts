import insights from "./scripts/insights.mjs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  base: "./",
  plugins: [
    insights(),
    react(),
    tailwind(),
    {
      name: "local-react-refresh",
      apply: "serve",
      // Only the local dev server adds an inline React refresh preamble.
      transformIndexHtml(html) {
        return html.replace(
          /<meta http-equiv="Content-Security-Policy"[^>]*>/,
          "",
        );
      },
    },
  ],
  build: {
    assetsDir: "bundles",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/gsap/")) return "timelines";
        },
      },
    },
  },
});
