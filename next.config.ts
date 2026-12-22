import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images are resized by Sanity's image CDN (see src/lib/image-loader.ts)
    // instead of Vercel Image Optimization, whose free quota was used up.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    qualities: [75, 100],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
