import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "3000-i80gi1u9hcgft9ij1i9w6-b84d1a3d.us5.manus.computer",
  ],
};

export default nextConfig;
