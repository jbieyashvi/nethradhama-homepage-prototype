import { defineConfig } from "vite";

// BASE is set by the GitHub Pages workflow (served from /<repo>/); local dev stays at "/".
export default defineConfig({
  base: process.env.BASE || "/",
});
