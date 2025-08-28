import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https', // or 'http' if applicable
        hostname: 'i.imgur.com', // Replace with the hostname of your image host
      },
    ],
  },
};

export default nextConfig;
