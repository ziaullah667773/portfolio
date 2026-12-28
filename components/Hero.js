import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { profile } from "../data/portfolio";

export default function Hero() {
  const icons = [
    ["LinkedIn", profile.linkedin, FaLinkedin],
    ["GitHub", profile.github, FaGithub],
    ["Email", `mailto:${profile.email}`, MdEmail],
  ];
  return (
    <header id="home" className="pt-28 pb-16 md:min-h-[88vh] flex items-center">
      <div className="wrap w-full grid md:grid-cols-2 gap-8 items-center">
        <Image src="/images/zia.webp" alt="Zia Ullah" width={750} height={756} priority className="w-64 sm:w-80 md:w-full max-w-md mx-auto" />
        <div className="text-center md:text-left">
          <p className="text-5xl md:text-6xl font-bold text-cyan-400">Hello!</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">My name is <span className="whitespace-nowrap">{profile.name}</span></h1>
          <p className="text-xl md:text-2xl font-semibold text-gray-300 mt-4">{profile.role}</p>
          <p className="mt-4 text-gray-300 text-lg max-w-lg mx-auto md:mx-0">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#projects" className="btn-primary">See my work</a>
            <a href="#contact" className="btn-outline">Contact me</a>
            {/* Only shown once a CV file is set in data/portfolio.js */}
            {profile.cv && <a href={profile.cv} download className="btn-outline">Download CV</a>}
          </div>
          <div className="mt-6 flex gap-2 justify-center md:justify-start text-3xl">
            {icons.map(([label, href, Icon]) => (
              <a key={label} href={href} aria-label={label} className="p-2 text-gray-400 hover:text-white"><Icon /></a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
