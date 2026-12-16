import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite config for the React frontend.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // the frontend runs here
    // PROXY: the frontend and backend run on different ports (5173 vs 4000).
    // Browsers normally block a page on one port from calling another ("CORS").
    // Instead of dealing with that, we tell Vite: any request that starts with
    // /api should be quietly forwarded to the backend at localhost:4000.
    // So in our code we just call fetch("/api/options") and it "just works".
    // (We chose the proxy because it needs no extra package on the server side.)
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
});
