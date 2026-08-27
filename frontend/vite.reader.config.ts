import { fileURLToPath, URL } from "node:url";

import vue from "@vitejs/plugin-vue";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");

  return {
    base: env.VITE_BASE_PATH || "/",
    plugins: [vue()],
    build: {
      rollupOptions: {
        input: {
          index: fileURLToPath(new URL("./index-reader.html", import.meta.url)),
        },
      },
    },
  };
});
