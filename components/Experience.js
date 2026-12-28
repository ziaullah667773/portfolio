import Heading from "./Heading";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="wrap">
        <Heading first="My" second="Experience" />
        <ol className="max-w-2xl mx-auto border-l-4 border-cyan-700">
          {experience.map((e) => (
            <li key={e.title} className="relative pl-8 pb-10 last:pb-0">
              <span className="absolute -left-3 top-1 w-5 h-5 rounded-full bg-gray-800 border-4 border-cyan-400" />
              <h3 className="text-xl font-semibold text-white">{e.title}</h3>
              <p className="text-cyan-300">{e.place}</p>
              <p className="text-gray-400">{e.when}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
