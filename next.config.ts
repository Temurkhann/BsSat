import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize images for better SEO and performance
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Compress output for better performance
  compress: true,
};

export default nextConfig;
