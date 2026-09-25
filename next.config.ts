import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The WordPress host is slow; give each page room rather than failing the build.
  staticPageGenerationTimeout: 180,
  // /pov was live briefly before the page was renamed to Product Thinking.
  async redirects() {
    return [
      { source: "/pov", destination: "/product-thinking", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "nahidkomol.com" },
      { protocol: "https", hostname: "**.nahidkomol.com" },
      { protocol: "https", hostname: "secure.gravatar.com" },
    ],
  },
};

export default nextConfig;
