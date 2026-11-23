// vite.login.config.js (login page)
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/login/",                 // assets load from /login/assets/...
  build: {
    outDir: "dist/login",
    rollupOptions: { input: "login.html" },
  },
});