/**
 * LinkedIn recommendations Nahid has received, transcribed from his profile.
 *
 * These are other people's words. Do not reword them. Quotes that LinkedIn
 * truncated with "see more" are cut at a clean sentence boundary rather than
 * invented past that point. `role` is a shortened form of each person's
 * headline, because the full pipe-separated versions are unreadable in a card.
 */

export type Testimonial = {
  name: string;
  role: string;
  relationship: string;
  year: string;
  quote: string;
  /** Short pull-quote for tight spaces. Always a verbatim slice of `quote`. */
  short: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "S. M. Nafeeur Rahman Rubel",
    role: "Founder, Deque Lab",
    relationship: "Nahid was his mentor",
    year: "2026",
    quote:
      "Nahid Komol was my mentor on a Course. The course was \"Keyword Research to Topical Authority\". He knows the topic in depth. I was really impressed with his mentoring capability.",
    short: "He knows the topic in depth. I was really impressed with his mentoring capability.",
  },
  {
    name: "Ashiquzzaman Kiron",
    role: "AI Product Manager, 2x Founder",
    relationship: "Worked on the same team",
    year: "2025",
    quote:
      "Nahid excels in product strategy and planning, combining a strong sense of market understanding with the ability to translate ideas into actionable roadmaps. Their writing skills are top-notch, whether it's crafting clear product documentation, creating engaging content, or communicating strategies to stakeholders.",
    short: "Combines a strong sense of market understanding with the ability to translate ideas into actionable roadmaps.",
  },
  {
    name: "Saif Hassan",
    role: "Product Manager, Awesome Motive",
    relationship: "Managed Nahid directly",
    year: "2025",
    quote:
      "Nahid is a highly skilled and reliable professional within the marketing industry with a strong grasp of both strategy and execution. His work on highly technical documentation, explainer videos, and growth-focused content marketing strategy and execution have directly contributed to overall growth.",
    short: "A strong grasp of both strategy and execution. His work has directly contributed to overall growth.",
  },
  {
    name: "Sakil Adnan",
    role: "Head of Content at weDevs, now PMM at BuddyBoss",
    relationship: "Managed Nahid directly",
    year: "2024",
    quote:
      "Having served as the Head of Content at weDevs, I had the pleasure of witnessing Nahid's exceptional skills as a SaaS-WordPress Content Writer, Strategist, and Marketer. Nahid consistently showcased a profound understanding of technical subjects, effortlessly translating them into compelling content.",
    short: "A profound understanding of technical subjects, effortlessly translating them into compelling content.",
  },
  {
    name: "Tanvir Faisal",
    role: "Digital Marketing Specialist, SaaS and WordPress",
    relationship: "Worked on the same team",
    year: "2023",
    quote:
      "I was thoroughly impressed with his expertise in SaaS and WordPress content creation. His ability to write informative, engaging, and well-researched content is exceptional. Additionally, Nahid's technical writing skills and attention to detail are outstanding, which makes his work reliable and trustworthy.",
    short: "His ability to write informative, engaging, and well-researched content is exceptional.",
  },
  {
    name: "Adrita Chakraborty",
    role: "Technical Content Strategist, CEO and Co-Founder",
    relationship: "Worked on the same team",
    year: "2022",
    quote:
      "In the Content Marketing team of weDevs, I have worked with Nahid in the same team. He is renowned as a Marketing and Technical Content Writer. Besides that, he used to explore Search Engine Optimization (SEO), multiple social platforms, and create amazing videos. This person knows how to cope with Google and pull maximum visitors to the website.",
    short: "This person knows how to cope with Google and pull maximum visitors to the website.",
  },
  {
    name: "Saad Sharif Ahmed",
    role: "Senior Product Manager, ex-Agoda",
    relationship: "Was senior to Nahid",
    year: "2022",
    quote:
      "Nahid is an amazing person to work with. He knows how to breathe life into an otherwise dull work environment. He can write well researched content which is properly optimized for search engines. The rankings for said content stand as a testament to his skill.",
    short: "The rankings for said content stand as a testament to his skill.",
  },
  {
    name: "Shams Sumon",
    role: "Assistant Manager, Marketing at Brain Station 23",
    relationship: "Worked on the same project",
    year: "2022",
    quote:
      "He is a professional content writer who can explain complex topics with easily understandable language. His content always performs better in search ranking. Also, he is a video content creator and editor. I had a lot of fun working with him. He could be a great asset to any company.",
    short: "He can explain complex topics with easily understandable language. His content always performs better in search ranking.",
  },
  {
    name: "Mainul Kabir Aion",
    role: "Chief Product Officer at Roxnor, ex-CMO",
    relationship: "Managed Nahid directly",
    year: "2021",
    quote:
      "Nahid is a bright writer and SEO expert. He can easily prepare good articles and also capable of ranking them on SERP. He has good research skills and can portray creativity with his writing. He has good leadership skills and would be a great asset for any company.",
    short: "A bright writer and SEO expert. He has good research skills and can portray creativity with his writing.",
  },
  {
    name: "Faisal Sarker",
    role: "Content Writer and Digital Marketer",
    relationship: "Worked on the same team",
    year: "2021",
    quote:
      "Nahid is a true professional when it comes to SEO and Content Writing. He can write actionable contents that rank high on search engines. On top of that, for his great personality and sense of humor, he is a great guy to work with.",
    short: "He can write actionable contents that rank high on search engines.",
  },
  {
    name: "Mehedi Hasan",
    role: "Product Manager, SaaS and WordPress",
    relationship: "Worked on the same team",
    year: "2020",
    quote:
      "Nahid did a great job growing weDevs presence in terms of converting the programming languages into the customer language, by writing amazing contents and product documentation. I'm amazed by his ability to learn things so quickly. He is a highly focused person as well as analytical.",
    short: "Converting the programming languages into the customer language.",
  },
  {
    name: "Golam Rabbir Shad",
    role: "Digital Marketing Strategist at weDevs",
    relationship: "Worked on the same team",
    year: "2020",
    quote:
      "He is a professional in and out. Has great knowledge in SEO and Social media. Also writes great contents.",
    short: "He is a professional in and out. Has great knowledge in SEO and Social media.",
  },
  {
    name: "K M Soriful Islam",
    role: "WordPress and SaaS Content Marketer",
    relationship: "Worked on the same team",
    year: "2020",
    quote:
      "He is a great guy. As a content writer and marketer, he has been working on some great platforms and produce killer content.",
    short: "He has been working on some great platforms and produce killer content.",
  },
  {
    name: "Al Suzaud Dowla",
    role: "Content Manager and Content Strategist",
    relationship: "Worked on the same team",
    year: "2020",
    quote:
      "Nahid is a great content developer who can write almost any type of SEO optimized article and he is an amazing keyword researcher and can meet the deadline always.",
    short: "An amazing keyword researcher and can meet the deadline always.",
  },
];

export const testimonialCount = testimonials.length;
