import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const API_ESPN_REGEX = /^\/api\/espn/;

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/espn": {
        target: "https://site.api.espn.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(API_ESPN_REGEX, ""),
      },
    },
  },
});
