import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  eslint: {
    // Error lint (unused vars, any, dll.) tidak memblokir build produksi
    ignoreDuringBuilds: true,
  },
  images: {
    // Gambar hasil upload disimpan di Vercel Blob
    remotePatterns: [
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
    ],
  },
};

export default nextConfig;

