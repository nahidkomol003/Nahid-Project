import { library } from "./library";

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
    title: "Top 10 Cloudways Alternatives: Features, Pricing, Pros & Cons",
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
    title: "Features page: landing copy",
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
  {
    brand: "MotionKit",
    title: "GSAP animation plugin for WordPress: full site copy",
    url: "https://motionkit.io/",
    image: "/work/brand/motionkit.jpg",
    kind: "Product site",
  },
  {
    brand: "BricksFly",
    title: "Complete Bricks Builder toolkit: full site copy",
    url: "https://bricksfly.com/",
    image: "/work/brand/bricksfly.jpg",
    kind: "Product site",
  },
];

export const archive = {
  label: "32 more articles published at weDevs",
  url: "https://wedevs.com/author/nahidsharif626/",
};

/** Long-tail archive: everything published during the weDevs years. */
export const wedevsArchive: { title: string; url: string; image: string }[] = [
  { title: "How To Use WooCommerce Product Table on Your Online Store", url: "https://wedevs.com/blog/155762/how-to-add-woocommerce-product-table/" , image: "/work/wedevs/how-to-add-woocommerce-product-table.jpg" },
  { title: "How to create online Database with weForms for free!", url: "https://wedevs.com/blog/191545/create-online-database-with-weforms-for-free/" , image: "/work/wedevs/create-online-database-with-weforms-for-free.jpg" },
  { title: "Best WordPress SMS plugin For Small-Medium Business", url: "https://wedevs.com/blog/225795/how-to-enable-wordpress-sms-notification-plugin/" , image: "/work/wedevs/how-to-enable-wordpress-sms-notification-plugin.jpg" },
  { title: "YouTube Marketing Strategy: 9 Proven Tips for Beginners", url: "https://wedevs.com/blog/233430/youtube-marketing-strategy/" , image: "/work/wedevs/youtube-marketing-strategy.jpg" },
  { title: "How to make a review page on WordPress using Happy Addons", url: "https://wedevs.com/blog/235721/how-to-make-a-review-page-on-wordpress/" , image: "/work/wedevs/how-to-make-a-review-page-on-wordpress.jpg" },
  { title: "Manage Files, Documents & Duplicate Projects with WP Project Manager", url: "https://wedevs.com/blog/238467/how-to-manage-files-documents-duplicate-projects-with-wp-project-manager/" , image: "/work/wedevs/how-to-manage-files-documents-duplicate-projects-with-wp-project-manager.jpg" },
  { title: "Free WordPress Form Builder That will Ease Your Email Marketing Task", url: "https://wedevs.com/blog/239673/wordpress-form-builder-for-email-marketing/" , image: "/work/wedevs/wordpress-form-builder-for-email-marketing.jpg" },
  { title: "How To design a Blog with Happy Addons & Elementor", url: "https://wedevs.com/blog/245570/how-to-design-a-blog-with-elementor/" , image: "/work/wedevs/how-to-design-a-blog-with-elementor.jpg" },
  { title: "Customize WordPress Login Page in 10 Minutes", url: "https://wedevs.com/blog/256497/customize-wordpress-login-page/" , image: "/work/wedevs/customize-wordpress-login-page.jpg" },
  { title: "How To Utilize HTML Email Template Builder in Email Marketing", url: "https://wedevs.com/blog/262738/how-to-utilize-html-email-template-builder/" , image: "/work/wedevs/how-to-utilize-html-email-template-builder.jpg" },
  { title: "Best WordPress Frontend Content Editors weDevs", url: "https://wedevs.com/blog/280719/wordpress-frontend-content-editor-with-wp-user-frontend/" , image: "/work/wedevs/wordpress-frontend-content-editor-with-wp-user-frontend.jpg" },
  { title: "How to create an online shop with Dokan on WordPress", url: "https://wedevs.com/blog/298981/create-online-shop-with-dokan/" , image: "/work/wedevs/create-online-shop-with-dokan.jpg" },
  { title: "How To Create a Nonprofit Website & Generate Donations", url: "https://wedevs.com/blog/308746/how-to-create-a-nonprofit-website-using-wp-user-frontend/" , image: "/work/wedevs/how-to-create-a-nonprofit-website-using-wp-user-frontend.jpg" },
  { title: "Right Way to Use Pop-ups on Your Website to Increase Sales", url: "https://wedevs.com/blog/315764/how-to-use-popups-on-ecommerce-websites-to-boost-sales/" , image: "/work/wedevs/how-to-use-popups-on-ecommerce-websites-to-boost-sales.jpg" },
  { title: "How to Create a Website for Free in 5 Simple Steps", url: "https://wedevs.com/blog/324773/how-to-create-a-website-for-free/" , image: "/work/wedevs/how-to-create-a-website-for-free.jpg" },
  { title: "Meet The Best WooCommerce POS System", url: "https://wedevs.com/blog/339994/pos-system-review-wepos/" , image: "/work/wedevs/pos-system-review-wepos.jpg" },
  { title: "How To Customize Your WooCommerce Store Using Happy Addons", url: "https://wedevs.com/blog/352018/how-to-customize-woocommerce-shop-page/" , image: "/work/wedevs/how-to-customize-woocommerce-shop-page.jpg" },
  { title: "Activate LiveChat App on Your Marketplace Using WhatsApp & TawkTo", url: "https://wedevs.com/blog/354127/introducing-tawkto-and-whatsapp-livechat-app/" , image: "/work/wedevs/introducing-tawkto-and-whatsapp-livechat-app.jpg" },
  { title: "Most Common eCommerce Marketplace Issues in WordPress", url: "https://wedevs.com/blog/354965/ecommerce-marketplace-issues-wordpress-dokan/" , image: "/work/wedevs/ecommerce-marketplace-issues-wordpress-dokan.jpg" },
  { title: "Customize Dokan Marketplace Using Besa Theme (3 Easy Steps)", url: "https://wedevs.com/blog/355409/customize-dokan-marketplace-using-besa-theme/" , image: "/work/wedevs/customize-dokan-marketplace-using-besa-theme.jpg" },
  { title: "eCommerce Business Tips For New Entrepreneurs", url: "https://wedevs.com/blog/363880/ecommerce-business-tips-for-new-entrepreneurs/" , image: "/work/wedevs/ecommerce-business-tips-for-new-entrepreneurs.jpg" },
  { title: "An Easy Guide for Marketplace Owners to Get More Sales Using Dokan Live Chat Module", url: "https://wedevs.com/blog/365038/tips-for-closing-sales-with-live-chat/" , image: "/work/wedevs/tips-for-closing-sales-with-live-chat.jpg" },
  { title: "How to Allow Your Users Manage Comments from Frontend in WordPress", url: "https://wedevs.com/blog/369870/how-to-use-comments-manager-module/" , image: "/work/wedevs/how-to-use-comments-manager-module.jpg" },
  { title: "5 Proven Neuromarketing Strategies You Should Know About", url: "https://wedevs.com/blog/375567/neuromarketing-strategies-for-marketers/" , image: "/work/wedevs/neuromarketing-strategies-for-marketers.jpg" },
  { title: "6 Best Free Membership Management Software", url: "https://wedevs.com/blog/378005/best-free-membership-management-software/" , image: "/work/wedevs/best-free-membership-management-software.jpg" },
  { title: "How To Create a Travel Accessories Website with WordPress", url: "https://wedevs.com/blog/383581/how-to-create-travel-accessories-website-wordpress/" , image: "/work/wedevs/how-to-create-travel-accessories-website-wordpress.jpg" },
  { title: "Table Rate Shipping to Optimize Marketplace Shipping Options", url: "https://wedevs.com/blog/387522/table-rate-shipping-for-woocommerce-marketplace/" , image: "/work/wedevs/table-rate-shipping-for-woocommerce-marketplace.jpg" },
  { title: "How To Create Coupon Codes in WordPress (4 Simple Steps)", url: "https://wedevs.com/blog/390967/how-to-create-coupon-codes-in-wordpress/" , image: "/work/wedevs/how-to-create-coupon-codes-in-wordpress.jpg" },
  { title: "How to Use WhatsApp for Marketing: 10 Strategies to Follow", url: "https://wedevs.com/blog/479452/how-to-use-whatsapp-for-marketing/" , image: "/work/wedevs/how-to-use-whatsapp-for-marketing.jpg" },
  { title: "Introducing weDocs Pro- Best Documentation plugin for WordPress", url: "https://wedevs.com/blog/482283/documentation-plugin-for-wordpress/" , image: "/work/wedevs/documentation-plugin-for-wordpress.jpg" },
  { title: "Introducing FlyWP: A Customizable Managed WordPress Cloud Hosting Solution", url: "https://wedevs.com/blog/482646/server-management-solution-for-wordpress/" , image: "/work/wedevs/server-management-solution-for-wordpress.jpg" },
  { title: "Introducing InboxWP - WordPress Transactional Email Sender", url: "https://wedevs.com/blog/483538/inboxwp-wordpress-transactional-email-plugin/" , image: "/work/wedevs/inboxwp-wordpress-transactional-email-plugin.jpg" },
];


/**
 * Two weDevs pieces are featured above and also appear in the archive list.
 * Derive both the archive display list and the headline count from the data so
 * nothing is shown twice and the number can never drift from reality.
 */
const featuredUrls = new Set([...writing, ...productWork].map((item) => item.url));

export const archiveOnly = wedevsArchive.filter((item) => !featuredUrls.has(item.url));

export const totalPieces = new Set(
  [...writing, ...productWork, ...wedevsArchive, ...library].map((item) => item.url),
).size;

/** Distinct client brands represented across every published piece. */
export const brandCount = new Set([
  ...writing.map((item) => item.brand),
  ...productWork.map((item) => item.brand),
  ...library.map((item) => item.brand),
  "weDevs",
]).size;
