import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Hides the Next.js "N" badge while developing. It never shows on the live site.
  devIndicators: false,
  // Short address for the clickable PHAROX prototype, a plain HTML app in public/pharox.
  redirects: () => [{ source: "/pharox", destination: "/pharox/index.html", permanent: false }],
};

export default nextConfig;
