// Only the parts of old-designs/components/Content.js that Nav1, Hero, Services and Hireme use.
// Left out: skills, Projects, Testimonials (reviews), Contact (phone and contact details), Footer.
import { TbSmartHome } from "react-icons/tb";
import { RiServiceLine } from "react-icons/ri";
import { MdOutlinePermContactCalendar } from "react-icons/md";

export const content = {
  // Fixed in 2026: only links to sections that exist on this page, each with a name for
  // screen readers (the old #skills, #projects and #contact sections are not part of it).
  nav: [
    {
      link: "#home",
      label: "Home",
      icon: TbSmartHome,
    },
    {
      link: "#services",
      label: "Services",
      icon: RiServiceLine,
    },
    {
      link: "#hireme",
      label: "Hire me",
      icon: MdOutlinePermContactCalendar,
    },
  ],
  hero: {
    title: "Web Developer",
    firstName: "ZIA",
    LastName: "ULLAH",
    btnText: "Hire Me",
    image: "/images/zia-cutout.webp",
    hero_content: [],
  },
  services: {
    title: "Services",
    subtitle: "WHAT I OFFER",
    service_content: [
      {
        title: "Web Development",
        para: "Websites built with HTML, CSS, Tailwind, React and Next.js.",
        logo: "/images/logo1.png",
      },
      {
        title: "ui / ux DESIGNING",
        para: "Page layouts like the menus and sign-in pages in this CSS Lab, made to work on phones and computers.",
        logo: "/images/logo2.png",
      },
      {
        title: "PhotoShop Editing",
        para: "Sample text: editing pictures for web pages.",
        logo: "/images/logo3.png",
      },
    ],
  },
  Hireme: {
    title: "Hire Me",
    subtitle: "FOR YOUR PROJECTS",
    image1: "/images/zia-cutout.webp",
    para: "Want to work together? Use the Hire Me button to go to the contact section of my portfolio.",
    btnText: "Hire Me",
  },
};
