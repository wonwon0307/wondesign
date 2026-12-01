import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: ["apps/*", "components/*", "foundations/*", "packages/*"],
    coverage: {
      exclude: [
        "**/index.ts",
        "**/cli.ts",
        "**/server.ts",
        "**/*.css.ts",
        "**/*/tests/*",
        "**/dist/*",
        "**/node_modules/*",
        "**/demos/**",
      ],
      provider: "v8",
      reporter: [["text", { skipFull: true }]],
    },
  },
});
