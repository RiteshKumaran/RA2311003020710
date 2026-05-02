import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    proxy: {
      "/evaluation-service": {
        target: "http://20.244.56.144",
        changeOrigin: true
      }
    }
  }
});
