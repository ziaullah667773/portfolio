import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import Heading from "./Heading";
import { profile } from "../data/portfolio";

export default function Contact() {
  const rows = [
    [MdEmail, profile.email, `mailto:${profile.email}`],
    [MdPhone, profile.phone, profile.phoneLink, "Phone: ", profile.whatsapp],
    [FaLinkedin, "LinkedIn profile", profile.linkedin],
    [MdLocationOn, profile.location, null],
  ];
  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="wrap">
        <Heading first="Contact" second="Me" sub="Do you have a job or project for me? Email, call or WhatsApp me." />
        {/* Desktop: two columns filled top to bottom, so the phone sits under the email. */}
        <ul className="grid lg:grid-cols-2 lg:grid-rows-2 lg:grid-flow-col gap-5">
          {rows.map(([Icon, text, href, srLabel, whatsapp]) => (
            <li key={text} className="flex items-center gap-4 bg-gray-800 rounded-xl p-5">
              <span className="shrink-0 w-12 h-12 rounded-full bg-cyan-700 text-white text-2xl flex items-center justify-center"><Icon aria-hidden="true" /></span>
              {whatsapp ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a href={href} className="whitespace-nowrap text-white hover:text-cyan-300">{srLabel && <span className="sr-only">{srLabel}</span>}{text}</a>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Message me on WhatsApp (opens in a new tab)" className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-cyan-300 hover:text-white">
                    <FaWhatsapp aria-hidden="true" className="text-base" />WhatsApp
                  </a>
                </div>
              ) : href ? <a href={href} className="whitespace-nowrap text-white hover:text-cyan-300">{srLabel && <span className="sr-only">{srLabel}</span>}{text}</a> : <span className="text-white">{text}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
