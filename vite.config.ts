// vite.config.ts
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import path from "node:path";
import { livestoreDevtoolsPlugin } from "@livestore/devtools-vite";
import { visualizer } from "rollup-plugin-visualizer";
const __dirname = import.meta.dirname;

const shouldAnalyze = process.env.VITE_ANALYZE !== undefined;
const isProdBuild = process.env.NODE_ENV === "production";

export default defineConfig({
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 60001,
  },
  worker: isProdBuild ? { format: "es" } : undefined,
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart({ customViteReactPlugin: true }),
    viteReact(),
    livestoreDevtoolsPlugin({ schemaPath: "./src/livestore/schema.ts" }),
    shouldAnalyze
      ? visualizer({
          filename: path.resolve("./node_modules/.stats/index.html"),
          gzipSize: true,
          brotliSize: true,
        })
      : undefined,
  ],
  optimizeDeps: {
    // TODO remove once fixed https://github.com/vitejs/vite/issues/8427
    exclude: ["@livestore/wa-sqlite", "@overengineering/fps-meter"],
  },
});
