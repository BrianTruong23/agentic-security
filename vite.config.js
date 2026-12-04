import { defineConfig } from "vite";

// `npm run dev` -> serves on localhost AND your LAN IP (host: true == --host).
//   Open the "Network:" URL Vite prints to view from another device.
// `npm run build` -> builds with base "/agentic-security/" so it works as a
//   GitHub Pages PROJECT site at https://briantruong23.github.io/agentic-security/.
//   Dev keeps base "/" so local URLs stay clean.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/agentic-security/" : "/",
  server: {
    host: true,
    port: 5173,
    strictPort: false,
  },
  preview: {
    host: true,
    port: 4173,
  },
}));
