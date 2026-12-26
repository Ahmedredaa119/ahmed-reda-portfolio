import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Hides the Next.js "N" badge while developing. It never shows on the live site.
  devIndicators: false,
};

export default nextConfig;
