import type { NextConfig } from "next";

/**
 * GitHub Pages serves a project site under `/<repo>/`, so the CI workflow sets
 * NEXT_PUBLIC_BASE_PATH="/ua-solidarity-cafe". Locally it is empty and the site
 * runs at the root. Static export keeps the site a plain folder of HTML.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
