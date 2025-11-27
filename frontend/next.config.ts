import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // @ts-expect-error - eslint config is valid in Next.js but types might not reflect it yet in this version
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
