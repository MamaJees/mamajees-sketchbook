import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import dts from "vite-plugin-dts";

const isLib = process.env.BUILD_LIB === "1";

export default defineConfig({
  root: isLib ? undefined : ".",
  // Pages build sets PLAYGROUND_BASE=/mamajees-sketchbook/; local `vite` stays `/`
  base: isLib ? "/" : process.env.PLAYGROUND_BASE || "/",
  plugins: [
    react(),
    tailwindcss(),
    ...(isLib
      ? [
          dts({
            include: ["src"],
            outDir: "dist",
            rollupTypes: false,
          }),
        ]
      : []),
  ],
  resolve: {
    alias: [
      {
        find: "@mamajees/sketchbook/icons",
        replacement: resolve(__dirname, "src/lucide-icons.ts"),
      },
      {
        find: "@mamajees/sketchbook",
        replacement: resolve(__dirname, "src/index.ts"),
      },
    ],
  },
  build: isLib
    ? {
        lib: {
          entry: {
            index: resolve(__dirname, "src/index.ts"),
            icons: resolve(__dirname, "src/lucide-icons.ts"),
          },
          formats: ["es"],
          fileName: (_format, entryName) => `${entryName}.js`,
        },
        rollupOptions: {
          external: [
            "react",
            "react-dom",
            "react/jsx-runtime",
            "radix-ui",
            "lucide-react",
            "clsx",
            "@mamajees/doodlatar",
            /^radix-ui\//,
          ],
        },
        outDir: "dist",
        emptyOutDir: true,
        cssCodeSplit: false,
        sourcemap: true,
      }
    : {
        outDir: "playground-dist",
        emptyOutDir: true,
      },
  server: {
    port: 5173,
  },
});
