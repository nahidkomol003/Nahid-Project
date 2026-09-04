import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The WordPress host is slow; give each page room rather than failing the build.
  staticPageGenerationTimeout: 180,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "nahidkomol.com" },
      { protocol: "https", hostname: "**.nahidkomol.com" },
      { protocol: "https", hostname: "secure.gravatar.com" },
    ],
  },
};

export default nextConfig;
