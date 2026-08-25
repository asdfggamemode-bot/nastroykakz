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
    const dist = path.resolve(__dirname, "dist");
    fs.mkdirSync(dist, { recursive: true });
    for (const fileName of ["knopka.jpeg.jpeg", "resurska.jpeg.jpeg"]) {
      const src = path.resolve(__dirname, fileName);
      const dest = path.resolve(dist, fileName);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
      }
    }
  },
});

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile(), copyImageAssets()],
  server: {
    allowedHosts: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
