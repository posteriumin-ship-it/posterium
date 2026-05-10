import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      {
        source: "/modeli/:path*",
        destination: "/posteri",
        permanent: false,
      },
      {
        source: "/modeli",
        destination: "/posteri",
        permanent: false,
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["clsx", "tailwind-merge"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default config;
