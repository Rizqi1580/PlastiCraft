import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  eslint: {
    // Error lint (unused vars, any, dll.) tidak memblokir build produksi
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;

