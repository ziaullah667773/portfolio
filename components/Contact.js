import { FaLinkedin } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import Heading from "./Heading";
import { profile } from "../data/portfolio";

export default function Contact() {
  const rows = [
    [MdEmail, profile.email, `mailto:${profile.email}`],
    [MdPhone, profile.phone, profile.phoneLink, "Phone: "],
    [FaLinkedin, "LinkedIn profile", profile.linkedin],
    [MdLocationOn, profile.location, null],
  ];
  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="wrap">
        <Heading first="Contact" second="Me" sub="Do you have a job or project for me? Send me an email." />
        {/* Desktop: two columns filled top to bottom, so the phone sits under the email. */}
        <ul className="grid lg:grid-cols-2 lg:grid-rows-2 lg:grid-flow-col gap-5">
          {rows.map(([Icon, text, href, srLabel]) => (
            <li key={text} className="flex items-center gap-4 bg-gray-800 rounded-xl p-5">
              <span className="shrink-0 w-12 h-12 rounded-full bg-cyan-700 text-white text-2xl flex items-center justify-center"><Icon aria-hidden="true" /></span>
              {href ? <a href={href} className="whitespace-nowrap text-white hover:text-cyan-300">{srLabel && <span className="sr-only">{srLabel}</span>}{text}</a> : <span className="text-white">{text}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
