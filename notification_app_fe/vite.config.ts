import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/evaluation-service": {
        target: "http://20.244.56.144",
        changeOrigin: true
      }
    }
  }
});
