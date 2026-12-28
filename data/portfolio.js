import { SiHtml5, SiCss, SiReact, SiNextdotjs, SiNodedotjs, SiPython } from "react-icons/si";

// All the text on the site lives here. To change the site, edit this file.

export const profile = {
  name: "Zia Ullah",
  role: "E-commerce Manager & Web Developer",
  intro: "I manage fashion shops on TikTok Shop and Shopee, and I help build the websites and software that run them.",
  location: "Kuala Lumpur, Malaysia",
  email: "ziaullah667773@gmail.com",
  phone: "+60 11-6876 2461",
  phoneLink: "tel:+601168762461",
  whatsapp: "https://wa.me/601168762461",
  linkedin: "https://www.linkedin.com/in/zia-ullah-981351118/",
  github: "https://github.com/ziaullah667773",
  // Path to the CV file, for example "/cv.pdf". The "Download CV" button only shows when this is not empty.
  cv: "",
  // The live address of the site, used for sharing links (Open Graph).
  siteUrl: "https://zia-ullah.vercel.app",
  // true = show a "CSS Lab" card at the end of the Projects section on the home page.
  showLab: true,
};

export const about = [
  "I work full-time at ALFARO, a Malaysian fashion brand, and part-time at Sara Sajeeda. I look after listings, prices, stock, flash sales and ads on TikTok Shop and Shopee.",
  "I also have a software engineering degree. I help build and maintain the brand websites and Dracarys, the system that connects all our shops.",
];

export const numbers = [
  { value: "3+", label: "years in e-commerce" },
  { value: "6", label: "ALFARO shops managed" },
  { value: "386", label: "published listings" },
];

// level: 1 = beginner, 2 = intermediate, 3 = advanced
export const techSkills = [
  { name: "HTML", Icon: SiHtml5, level: 3 },
  { name: "CSS & Tailwind", Icon: SiCss, level: 3 },
  { name: "React", Icon: SiReact, level: 2 },
  { name: "Next.js", Icon: SiNextdotjs, level: 2 },
  { name: "Node.js", Icon: SiNodedotjs, level: 1 },
  { name: "Python", Icon: SiPython, level: 1 },
];

// Shown in a small box at the end of the Skills section.
export const nowLearning = "Python, data structures and algorithms, and system design.";

export const shopSkills = [
  "TikTok Shop", "Shopee", "Lazada", "Product listings", "Flash sales", "Stock planning",
  "TikTok Ads", "Shopee Ads", "Facebook Ads", "Google Ads", "Sales reports",
];

export const dracarys = {
  problem: "Two fashion brands sell the same products on their website, TikTok Shop and Shopee. If one shop sells the last piece and the others don’t know, a customer orders something we can’t send.",
  points: [
    "One stock number for every size, shared by all shops",
    "The same order is never counted twice",
    "Publish and update TikTok Shop and Shopee listings",
    "Flash sales, and sales reports for each shop",
  ],
  role: "I decide what the shops need, direct AI coding tools to build it, test and deploy changes, and use it every day.",
  tech: ["Next.js", "Django", "Python", "Celery", "PostgreSQL", "Docker"],
};

export const websites = [
  {
    name: "ALFARO website",
    image: "/images/alfaro.jpg",
    text: "Online store for a Malaysian fashion brand. Products, prices and stock come from Dracarys.",
    tech: ["Next.js", "React"],
    url: "https://alfaro.com.my",
  },
  {
    name: "Sara Sajeeda website",
    image: "/images/sara.jpg",
    text: "Online store with cash-on-delivery offer pages, and tracking that shows which Facebook ads bring sales.",
    tech: ["Next.js", "React"],
    url: "https://sarasajeeda.com",
  },
];

export const experience = [
  { title: "E-commerce Manager & Frontend Developer", place: "ALFARO Sdn Bhd", when: "Sep 2023 – Present, full-time" },
  { title: "E-commerce Manager & Web Developer", place: "Sara Sajeeda", when: "Aug 2026 – Present, part-time" },
  { title: "MERN Stack Developer", place: "Eziline Software House", when: "Jul 2022 – Sep 2022" },
  { title: "Bachelor of Software Engineering", place: "COMSATS University Islamabad", when: "2016 – 2020" },
];
