import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    host: "::",
    port: 5173,
    hmr: { overlay: false },
    proxy: {
      "/predict": "http://localhost:8080",
      "/generate-meal-plan": "http://localhost:8080",
    },
  },
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
