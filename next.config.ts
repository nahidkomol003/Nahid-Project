import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The WordPress host is slow; give each page room rather than failing the build.
  staticPageGenerationTimeout: 180,
  async redirects() {
    return [
      // /pov was live briefly before the page was renamed to Product Thinking.
      { source: "/pov", destination: "/product-thinking", permanent: true },
      // Services and Digital Services were the same page twice. The content
      // now lives at /services and this path follows it.
      { source: "/digital-services", destination: "/services", permanent: true },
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
