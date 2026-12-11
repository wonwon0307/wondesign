import type { NextConfig } from "next";
import { createVanillaExtractPlugin } from "@vanilla-extract/next-plugin";
import { createWonDocs } from "@wondocs/next-plugin";

const withVanillaExtract = createVanillaExtractPlugin({
  unstable_turbopack: { mode: "on" },
});

const withWonDocs = createWonDocs({
  contentsDir: ["./docs/foundations", "./docs/ui"],
  allowUnlinkedPages: true,
});

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  redirects: () => [
    {
      source: "/foundations",
      destination: "/foundations/introduction",
      permanent: false,
    },
    {
      source: "/ui",
      destination: "/ui/introduction",
      permanent: false,
    },
  ],
};

export default withWonDocs(withVanillaExtract(nextConfig));
