import { defineConfig } from "tsdown";
import { vanillaExtractPlugin } from "@vanilla-extract/rollup-plugin";

const clientComponentPaths = new Set([
  "CodeBlock/index.mjs",
  "Keyboard/index.mjs",
  "Navbar/index.mjs",
  "Toast/index.mjs",
  "Tooltip/index.mjs",
]);

export default defineConfig([
  {
    entry: ["src/*/index.ts"],
    plugins: [vanillaExtractPlugin()],
    format: ["esm"],
    dts: true,
    clean: false,
    banner: (chunk) => {
      if (clientComponentPaths.has(chunk.fileName)) {
        return { js: '"use client";' };
      }
    },
  },
]);
