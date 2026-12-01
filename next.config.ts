import type { NextConfig } from "next";

// `GITHUB_PAGES=1` produces a fully static site (out/) served from /<repo>/ on GitHub Pages.
const pages = process.env.GITHUB_PAGES === "1";
const basePath = pages ? process.env.PAGES_BASE_PATH ?? "/lingora" : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(pages ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: pages ? "1" : "0",
  },
};

export default nextConfig;
