import { defineConfig } from "vite";

// `npm run dev` -> serves on localhost AND your LAN IP (host: true == --host).
// Open the "Network:" URL Vite prints to view from another device.
export default defineConfig({
  server: {
    host: true,
    port: 5173,
    strictPort: false,
  },
  preview: {
    host: true,
    port: 4173,
  },
});
