import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/react-dom") || id.includes("node_modules/scheduler")) {
            return "react-vendor";
          }
          if (id.includes("node_modules/@react-three/fiber")) {
            return "r3f-vendor";
          }
          if (id.includes("node_modules/three/examples")) {
            return "three-addons";
          }
          if (id.includes("node_modules/three")) {
            return "three-core";
          }
          return undefined;
        },
      },
    },
  },
});
