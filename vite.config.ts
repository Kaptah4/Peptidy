// Vitest rozšiřuje konfiguraci o `test` — proto import odsud, ne z "vite".
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import { fileURLToPath, URL } from "node:url";

// Označení sestavení. Zobrazuje se v patičce, takže je z aplikace poznat,
// kterou verzi zařízení právě používá — bez toho se stará cache pozná těžko.
//
// Ukládá se v UTC a na místní čas se převádí až v prohlížeči. Sestavení běží
// na serveru v UTC, takže bez převodu ukazuje patička čas o dvě hodiny
// pozadu a vypadá to, že se aplikace neaktualizovala.
const BUILD_ID = new Date().toISOString();

export default defineConfig({
  define: {
    __BUILD_ID__: JSON.stringify(BUILD_ID),
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png"],
      manifest: {
        name: "Peptidy — referenční přehled",
        short_name: "Peptidy",
        description:
          "Vzdělávací a referenční přehled publikovaných vědeckých dat o peptidech a příbuzných látkách.",
        lang: "cs",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#0B0D10",
        theme_color: "#0B0D10",
        categories: ["education", "medical", "reference"],
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Celá aplikace včetně dat se předcachuje — offline je výchozí režim,
        // ne nouzový. Data látek jsou součástí buildu, takže je Workbox pobere.
        globPatterns: ["**/*.{js,css,html,svg,png,woff2,json}"],
        // Aplikace je česko-anglická. Cyrilice, řečtina a vietnamština
        // zůstávají v buildu (prohlížeč si je stáhne, kdyby je potřeboval),
        // ale do offline balíčku nepatří — ušetří to přes 300 kB.
        globIgnores: [
          "**/*-{cyrillic,cyrillic-ext,greek,greek-ext,vietnamese}-*.woff2",
          // Statické fontsource balíčky nesou i .woff fallback. Každý
          // prohlížeč, který tuhle aplikaci utáhne, umí woff2.
          "**/*.woff",
        ],
        cleanupOutdatedCaches: true,
        navigateFallback: "/index.html",
        // Balík s ~90 látkami ve dvou jazycích přeroste výchozí 2 MB limit.
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
    }),
  ],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
