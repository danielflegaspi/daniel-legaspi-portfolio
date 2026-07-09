import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        "mrbeast-store": resolve(import.meta.dirname, "work/mrbeast-store.html"),
        "little-renegades": resolve(import.meta.dirname, "work/little-renegades.html"),
        "creative-testing-framework": resolve(import.meta.dirname, "work/creative-testing-framework.html"),
        "mrbeast-ai-production": resolve(import.meta.dirname, "work/mrbeast-ai-production.html"),
        "creative-production": resolve(import.meta.dirname, "work/creative-production.html"),
        resume: resolve(import.meta.dirname, "resume.html"),
      },
    },
  },
});
