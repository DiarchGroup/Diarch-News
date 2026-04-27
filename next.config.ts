import type { NextConfig } from "next";

const devPatterns = process.env.NODE_ENV === 'development'
  ? [{ protocol: 'https' as const, hostname: 'picsum.photos' }]
  : [];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      ...devPatterns,
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
