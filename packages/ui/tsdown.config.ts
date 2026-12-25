import { defineConfig } from "tsdown";
import { vanillaExtractPlugin } from "@vanilla-extract/rollup-plugin";

const clientComponentPaths = new Set([
  "Alert/index.mjs",
  "Alerter/index.mjs",
  "Checkbox/index.mjs",
  "CodeBlock/index.mjs",
  "Field/index.mjs",
  "Keyboard/index.mjs",
  "Navbar/index.mjs",
  "Popover/index.mjs",
  "Switch/index.mjs",
  "Table/index.mjs",
  "Toast/index.mjs",
  "Toaster/index.mjs",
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
