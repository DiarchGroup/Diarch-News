import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // ponytail: Sanity CDN already resizes+formats every image (urlForImage bakes
    // w/h/fit/auto=format), so Vercel's optimizer adds nothing but quota cost — once
    // its cap is hit it 402s and images go blank. Serve Sanity URLs directly.
    // Upgrade path: drop unoptimized + a paid Vercel plan for edge re-encoding.
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
