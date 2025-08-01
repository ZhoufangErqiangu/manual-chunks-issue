import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [vue()],
  clearScreen: false,
  build: {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          element: ["element-plus"],
          vue: ["vue"],
        },
      },
    },
    minify: false,
  },
});
