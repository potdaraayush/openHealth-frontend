import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // All /v1/* proxied to the API gateway in dev
      "/v1": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
  build: {
    // Production build goes straight into Flask's static folder
    // so serve.py can serve it without any extra config
    outDir: "../frontend/static/dist",
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Stable chunk names — easier to cache in production
        manualChunks: {
          react: ["react", "react-dom"],
        },
      },
    },
  },
});
