import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mlreadme-astro-blog",
    compatibilityDate: "2026-11-01",
    compatibilityFlags: ["global_fetch_strictly_public"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    observability: {
      enabled: true,
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
    },
  },
});
