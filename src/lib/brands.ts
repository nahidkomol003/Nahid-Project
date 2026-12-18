/**
 * The brands Nahid has worked with, for the logo wall on the portfolio page.
 *
 * Rules for this file:
 *  - `logo` points at a file in public/brands, taken from the brand's own site.
 *    Two of them (BricksFly, WP ERP) are drawn white for a dark header, so
 *    their near-white pixels were recoloured to ink. Brand colours are intact.
 *  - A brand with no usable logo file gets a wordmark tile instead of a
 *    substitute image, so nothing on the page pretends to be a logo it is not.
 *  - `kind` is taken from the brand's own title tag or homepage, not invented.
 *  - `result` appears only where there is a figure Nahid can point at: a
 *    results.ts entry, or a number he has confirmed from his own record.
 */

export type Brand = {
  slug: string;
  name: string;
  /** The brand's own site. Every tile links here. */
  url: string;
  /** Path in public/brands. Omitted when no logo file could be sourced. */
  logo?: string;
  /** What the product is, in the brand's own words. */
  kind: string;
  /** A documented figure from results.ts, shown as a badge. */
  result?: string;
};

export const brands: Brand[] = [
  {
    slug: "motionkit",
    name: "MotionKit",
    url: "https://motionkit.io",
    logo: "/brands/motionkit.webp",
    kind: "GSAP animation for WordPress",
    result: "+3,164% clicks",
  },
  {
    slug: "bricksfly",
    name: "BricksFly",
    url: "https://bricksfly.com",
    logo: "/brands/bricksfly.png",
    kind: "Bricks Builder toolkit",
    result: "0 to 689 clicks",
  },
  {
    slug: "shopidevs",
    name: "Shopidevs",
    url: "https://shopidevs.com",
    logo: "/brands/shopidevs.svg",
    kind: "Shopify development",
    result: "+169% clicks",
  },
  {
    slug: "zoyeq",
    name: "ZOYEQ",
    url: "https://www.zoyeq.com",
    logo: "/brands/zoyeq.svg",
    kind: "AI eCommerce platform",
    result: "BDT 150K+ campaign",
  },
  {
    slug: "flywp",
    name: "FlyWP",
    url: "https://flywp.com",
    logo: "/brands/flywp.svg",
    kind: "Managed WordPress hosting",
    result: "+45% organic",
  },
  {
    slug: "funnelkit",
    name: "FunnelKit",
    url: "https://funnelkit.com",
    logo: "/brands/funnelkit.svg",
    kind: "WooCommerce sales funnels",
    result: "+25% blog traffic",
  },
  {
    slug: "wedevs",
    name: "weDevs",
    url: "https://wedevs.com",
    logo: "/brands/wedevs.png",
    kind: "Dokan, WP ERP, WP User Frontend",
    result: "500+ articles ranked",
  },
  {
    slug: "wperp",
    name: "WP ERP",
    url: "https://wperp.com",
    logo: "/brands/wperp.png",
    kind: "HR, CRM and accounting for WordPress",
    result: "100+ docs written",
  },
  {
    slug: "happyaddons",
    name: "HappyAddons",
    url: "https://happyaddons.com",
    logo: "/brands/happyaddons.png",
    kind: "Elementor addons",
  },
  {
    slug: "animation-addons",
    name: "Animation Addons",
    url: "https://animation-addons.com",
    logo: "/brands/animation-addons.webp",
    kind: "Animation addons for Elementor",
    result: "+20% organic",
  },
  {
    slug: "eventin",
    name: "Eventin",
    url: "https://themewinter.com/eventin/",
    logo: "/brands/eventin.webp",
    kind: "Event management for WordPress",
    result: "+83% clicks",
  },
  {
    slug: "iexperto",
    name: "iExperto",
    url: "https://iexperto.io",
    logo: "/brands/iexperto.svg",
    kind: "Web design studio, Toronto",
  },
  {
    slug: "copvpn",
    name: "CopVPN",
    url: "https://copvpn.com",
    logo: "/brands/copvpn.svg",
    kind: "VPN service",
  },
  {
    slug: "aiseen",
    name: "AISeen",
    url: "https://www.aiseen.ai",
    kind: "AI brand visibility and AEO",
  },
  {
    slug: "appguard",
    name: "AppGuard",
    url: "",
    kind: "App security",
  },
];
