import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/abstracts/_variables.scss" as * ;
        @use "@/styles/abstracts/_mixins.scss" as * ;`,
      },
    },
  },
  resolve: {
    alias: {
      // This allows you to use '@' instead of '../../'
      "@": "/src",
    },
  },
});
