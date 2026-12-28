import Image from "next/image";
import Heading from "./Heading";
import { about, numbers } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="wrap">
        <Heading first="About" second="Me" />
        <div className="grid md:grid-cols-[1fr_320px] gap-12 items-center">
          <div>
            {about.map((text) => <p key={text} className="mb-5 text-lg max-w-2xl">{text}</p>)}
            <dl className="mt-10 grid grid-cols-3 gap-4 sm:gap-8">
              {numbers.map((n) => (
                <div key={n.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-gray-400 leading-6">{n.label}</dt>
                  <dd className="text-4xl md:text-5xl font-semibold text-cyan-400 mb-1">{n.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative w-64 md:w-full mx-auto">
            <div className="absolute inset-0 rounded-xl rotate-6 bg-gray-700" />
            <Image src="/images/zia-cutout.webp" alt="" width={844} height={927} className="relative rounded-xl bg-cyan-700 pt-8" />
          </div>
        </div>
      </div>
    </section>
  );
}
