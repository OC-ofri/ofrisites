import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The site has two root layouts (Hebrew and English), so the page for an
    // unknown address is one file of its own: src/app/global-not-found.tsx.
    globalNotFound: true,
  },
  // The motion clips never change under the same name (src/lib/clips.ts), so a
  // browser may keep them for a year.
  headers: async () => [
    { source: '/clips/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  ],
};

export default nextConfig;
