import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.codepen.io",
      },
    ],
  },
  /* config options here */
};

export default nextConfig;
