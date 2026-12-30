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
      // The preview of the new home became the home page itself.
      { source: "/preview", destination: "/", permanent: false },
    ];
  },
  images: {
    /**
     * Storage control. Next generates one cached variant per source image per
     * width in these lists, so the defaults (8 device widths up to 3840) turn
     * ~540 source images into thousands of stored files on Vercel.
     *
     * The widest this site ever renders one image is 1180 CSS px inside a
     * max-w-6xl container, so 2048 already covers a retina screen and 3840 was
     * only ever storage. Trimming the two widths nothing requests cuts the
     * variant count by a quarter and removes the largest file per image.
     */
    deviceSizes: [640, 828, 1080, 1200, 1920, 2048],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    // Keep a generated variant for a month instead of regenerating it.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [
      { protocol: "https", hostname: "nahidkomol.com" },
      { protocol: "https", hostname: "**.nahidkomol.com" },
      { protocol: "https", hostname: "secure.gravatar.com" },
    ],
  },
};

export default nextConfig;
