import { MdInventory2, MdLocalShipping, MdStorefront, MdFlashOn, MdBarChart, MdLiveTv } from "react-icons/md";
import { FiEye, FiRepeat, FiToggleLeft, FiLock } from "react-icons/fi";

// All the text on the Dracarys project page (/projects/dracarys).

export const page = {
  title: "Dracarys: one system for all our shops",
  subtitle:
    "It keeps listings, stock, orders, flash sales and reports together for two Malaysian fashion brands, across TikTok Shop, Shopee and their websites.",
  description:
    "How Dracarys keeps listings, stock, orders and flash sales together for two Malaysian fashion brands. Includes a stock demo you can try.",
};

// Three small facts under the title.
export const facts = [
  { value: "2", label: "brands" },
  { value: "9", label: "shops on TikTok Shop and Shopee" },
  { value: "2", label: "websites" },
];

// "The problem": two short paragraphs.
export const problem = [
  "The same products are sold on the website, TikTok Shop and Shopee. If one shop sells the last piece and the others don’t know, a customer orders something we can’t send.",
  "Updating every shop by hand is slow, flash sales have to be created again and again, and sales numbers sit in different places.",
];

// "How one order works": four steps, in order.
export const steps = [
  "An order arrives from the website, TikTok Shop or Shopee.",
  "It counts once. If the same message comes twice, the second one is ignored.",
  "Stock is reserved. One stock record holds the true number for each size.",
  "The other shops get the new number.",
];

// "What it does": six cards, at most 3 points each.
export const features = [
  {
    title: "Stock",
    Icon: MdInventory2,
    points: ["One stock number for each size", "Matches product codes between shops", "Finds sizes where a shop shows a different number"],
  },
  {
    title: "Orders",
    Icon: MdLocalShipping,
    points: ["Orders from all shops in one list", "Scan with a phone when packing", "Print shipping labels"],
  },
  {
    title: "Listings",
    Icon: MdStorefront,
    points: ["Publish and update TikTok Shop and Shopee listings", "Preview changes before sending them", "Make a second listing when one is full"],
  },
  {
    title: "Flash sales",
    Icon: MdFlashOn,
    points: ["Create TikTok flash sales", "Repeat them automatically", "Stop prices that are below the minimum"],
  },
  {
    title: "Reports",
    Icon: MdBarChart,
    points: ["Sales for each shop, using TikTok’s own rules", "Refunds, platform fees and ads", "Best sellers and slow stock"],
  },
  {
    title: "Live selling",
    Icon: MdLiveTv,
    points: ["Turn live comments into orders on one screen"],
  },
];

// "How we keep it safe": four short points.
export const safety = [
  { title: "Check first", Icon: FiEye, text: "Tools that change data show a preview before anything is saved." },
  { title: "Safe to repeat", Icon: FiRepeat, text: "Running the same job twice does not change stock twice." },
  { title: "Off by default", Icon: FiToggleLeft, text: "A new feature is turned on only after checking." },
  { title: "Brands stay separate", Icon: FiLock, text: "Each brand has its own data." },
];

// Two real problems, each told as Problem / Action / Result.
export const cases = [
  {
    problem: "A Sara Sajeeda product on Shopee had no room for 14 new designs.",
    action: "We created a second listing linked to the same product, with checks so stock is never counted twice.",
    result: "98 sizes and 1,384 pieces went on sale.",
  },
  {
    problem:
      "About 35 sizes showed different stock on Shopee and in our system, because the system compared stock with the last number it sent, not the real number on Shopee.",
    action: "We added a check that reads the live number and allows for reserved stock.",
    result: "The numbers matched again.",
  },
];

// "My part and how I work".
export const myPart =
  "I decide what the shops need, direct AI coding agents to build it, check their reports and tests, deploy the changes, and check the result on the live shops. Much of the code was written with AI tools. I also use the system every day as e-commerce manager.";

export const workSteps = [
  "Look at the real problem",
  "Write one small, safe task",
  "Check the tests and deploy",
  "Check the live shop",
];

// "What I learned".
export const learned = [
  "When money and stock are involved, safe is more important than fast.",
  "Every marketplace has different rules and limits, so plan for errors.",
  "Small changes that are easy to check are better than one big change.",
];

export const builtWith = [
  "Python", "Django", "Celery", "Redis", "PostgreSQL", "Next.js", "React", "Docker",
  "TikTok Shop API", "Shopee API", "Ninja Van API", "Meta Conversions API",
];
