/**
 * Published work samples. Preview images are stored in /public/work so the site
 * never depends on another company's server staying up.
 */

export type WorkItem = {
  brand: string;
  title: string;
  url: string;
  image: string;
  kind: string;
};

export const writing: WorkItem[] = [
  {
    brand: "FunnelKit",
    title: "How to Prevent WooCommerce Carding Attacks: 6 Proven Tips",
    url: "https://funnelkit.com/woocommerce-carding-attacks/",
    image: "/work/9.jpg",
    kind: "Security guide",
  },
  {
    brand: "Themewinter",
    title: "Google AI Overview Killing Your Traffic? Learn How To Fix It",
    url: "https://themewinter.com/fix-traffic-drop-google-ai-overview/",
    image: "/work/6.webp",
    kind: "AI search",
  },
  {
    brand: "Themewinter",
    title: "Is AI Replacing WordPress Plugins in 2026?",
    url: "https://themewinter.com/ai-killing-wordpress/",
    image: "/work/5.webp",
    kind: "Industry analysis",
  },
  {
    brand: "FunnelKit",
    title: "WooCommerce Orders to Google Sheets: 5 Ways to Sync",
    url: "https://funnelkit.com/woocommerce-orders-to-google-sheets/",
    image: "/work/10.jpg",
    kind: "Tutorial",
  },
  {
    brand: "Appsero",
    title: "How to Reduce Customer Churn in 10 Proven Ways",
    url: "https://appsero.com/digital-marketing/how-to-reduce-customer-churn/",
    image: "/work/7.png",
    kind: "SaaS growth",
  },
  {
    brand: "FlyWP",
    title: "Top 10 Cloudways Alternatives — Features, Pricing, Pros & Cons",
    url: "https://flywp.com/blog/5391/10-cloudways-alternatives/",
    image: "/work/4.png",
    kind: "Comparison",
  },
  {
    brand: "FlyWP",
    title: "How to Create a WordPress Staging Site with FlyWP",
    url: "https://flywp.com/blog/4534/how-to-create-a-wordpress-staging-site-with-flywp/",
    image: "/work/3.png",
    kind: "Product tutorial",
  },
  {
    brand: "HappyAddons",
    title: "How to Remove Malware From a WordPress Site",
    url: "https://happyaddons.com/how-to-remove-malware-from-wordpress-site/",
    image: "/work/2.png",
    kind: "Technical guide",
  },
  {
    brand: "HappyAddons",
    title: "How to Create a Website with Elementor and Give It a Professional Look",
    url: "https://happyaddons.com/how-to-create-a-website-with-elementor/",
    image: "/work/1.png",
    kind: "Tutorial",
  },
  {
    brand: "Appsero",
    title: "Git vs SVN: The Ultimate Comparison",
    url: "https://appsero.com/tips-tricks/git-vs-svn-version-control-system/",
    image: "/work/8.png",
    kind: "Developer content",
  },
  {
    brand: "weDevs",
    title: "5 Proven Neuromarketing Strategies You Should Know About",
    url: "https://wedevs.com/blog/375567/neuromarketing-strategies-for-marketers/",
    image: "/work/12.png",
    kind: "Marketing",
  },
  {
    brand: "weDevs",
    title: "How to Create a Website for Free in 5 Simple Steps",
    url: "https://wedevs.com/blog/324773/how-to-create-a-website-for-free/",
    image: "/work/11.png",
    kind: "Tutorial",
  },
];

export const productWork: WorkItem[] = [
  {
    brand: "FlyWP",
    title: "Full product documentation",
    url: "https://flywp.com/docs/",
    image: "/work/13.png",
    kind: "Documentation",
  },
  {
    brand: "CopVPN",
    title: "Features page — landing copy",
    url: "https://copvpn.com/features/",
    image: "/work/14.png",
    kind: "Landing page",
  },
  {
    brand: "Booktics",
    title: "WordPress appointment booking plugin",
    url: "https://arraytics.com/booktics/",
    image: "/work/15.webp",
    kind: "Campaign page",
  },
  {
    brand: "Eventin",
    title: "WordPress event calendar & ticketing",
    url: "https://themewinter.com/eventin/",
    image: "/work/16.webp",
    kind: "Product page",
  },
  {
    brand: "WPCafe",
    title: "WordPress restaurant & online ordering plugin",
    url: "https://themewinter.com/wp-cafe/",
    image: "/work/17.webp",
    kind: "Product page",
  },
  {
    brand: "Digital Pylot",
    title: "Software solutions agency site",
    url: "https://digitalpylot.io/",
    image: "/work/18.webp",
    kind: "Agency copy",
  },
  {
    brand: "Egens Lab",
    title: "AI-powered web & SaaS development services",
    url: "https://www.egenslab.com/",
    image: "/work/19.png",
    kind: "Positioning",
  },
];

export const archive = {
  label: "32 more articles published at weDevs",
  url: "https://wedevs.com/author/nahidsharif626/",
};
