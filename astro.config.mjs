import { defineConfig } from "astro/config";
import sanity from "@sanity/astro";
import { loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    integrations: [
      sanity({
        projectId: env.PUBLIC_SANITY_PROJECT_ID,
        dataset: env.PUBLIC_SANITY_DATASET,
        useCdn: env.PUBLIC_SANITY_USE_CDN === "true",
      }),
    ],
  };
});
