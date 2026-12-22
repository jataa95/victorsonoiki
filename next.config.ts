import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images as-is, never through Vercel's image optimiser: compress them before adding them.
  images: { unoptimized: true, formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
