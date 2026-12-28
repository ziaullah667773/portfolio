// Only the parts of old-designs/components/Content.js that Nav1, Hero, Services and Hireme use.
// Left out: skills, Projects, Testimonials (reviews), Contact (phone and contact details), Footer.
import { TbSmartHome } from "react-icons/tb";
import { BiUser } from "react-icons/bi";
import { RiServiceLine, RiProjectorLine } from "react-icons/ri";
import { MdOutlinePermContactCalendar } from "react-icons/md";

export const content = {
  nav: [
    {
      link: "#home",
      icon: TbSmartHome,
    },
    {
      link: "#skills",
      icon: BiUser,
    },
    {
      link: "#services",
      icon: RiServiceLine,
    },
    {
      link: "#projects",
      icon: RiProjectorLine,
    },
    {
      link: "#contact",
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
        para: "In publishing and graphic design, Lorem ipsum is a placeholder placeholder Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document elying on mean document elying on mean",
        logo: "/images/logo1.png",
      },
      {
        title: "ui / ux DESIGNING",
        para: "In publishing and graphic design, Lorem ipsum is a placeholder placeholder Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document elying on mean document elying on mean",
        logo: "/images/logo2.png",
      },
      {
        title: "PhotoShop Editing",
        para: "In publishing and graphic design, Lorem ipsum is a placeholder placeholder Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document elying on mean document elying on mean",
        logo: "/images/logo3.png",
      },
    ],
  },
  Hireme: {
    title: "Hire Me",
    subtitle: "FOR YOUR PROJECTS",
    image1: "/images/zia-cutout.webp",
    image2: "Hireme_person2",
    para: "In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document elying on mean",
    btnText: "Hire Me",
  },
};
