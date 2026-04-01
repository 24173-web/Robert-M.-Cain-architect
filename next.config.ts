import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Allow external images from Unsplash */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'prod.spline.design',
      },
    ],
  },
  /* Transpile Spline packages for compatibility */
  transpilePackages: ['@splinetool/react-spline', '@splinetool/runtime'],
};

export default nextConfig;
