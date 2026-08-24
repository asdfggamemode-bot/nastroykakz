import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const copyImageAssets = () => ({
  name: "copy-image-assets",
  closeBundle() {
    for (const fileName of ["knopka.jpeg.jpeg", "resurska.jpeg.jpeg"]) {
      fs.copyFileSync(
        path.resolve(__dirname, fileName),
        path.resolve(__dirname, "dist", fileName),
      );
    }
  },
});

// https://vite.dev/config/
export default defineConfig({
  base: "/nastroykakz/",
  plugins: [react(), tailwindcss(), viteSingleFile(), copyImageAssets()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
