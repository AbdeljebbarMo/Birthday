import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // base نسبي باش الموقع يخدم سواء locally ولا على GitHub Pages (subpath)
  base: "./",
});
