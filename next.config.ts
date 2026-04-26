import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  experimental: {
    optimizePackageImports: ["clsx", "tailwind-merge"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default config;
