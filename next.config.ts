import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The site has two root layouts (Hebrew and English), so the page for an
    // unknown address is one file of its own: src/app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default nextConfig;
