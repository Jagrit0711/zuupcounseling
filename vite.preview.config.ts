// Builds a single self-contained HTML file (preview-dist/index.html) that can be
// opened from anywhere — no server needed. Used for sharing quick demos.
//   npm run build:preview
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "path";

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: "./",
  define: {
    "import.meta.env.VITE_PREVIEW": JSON.stringify("1"),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "preview-dist",
  },
});
