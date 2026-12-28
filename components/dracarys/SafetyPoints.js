import Heading from "../Heading";
import { safety } from "../../data/dracarys";

// "How we keep it safe": four short points. Section is gray-900, so the cards are gray-800.
export default function SafetyPoints() {
  return (
    <section className="py-16 bg-gray-900">
      <div className="wrap">
        <Heading first="How we keep it" second="safe" />
        <ul className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {safety.map(({ title, Icon, text }) => (
            <li key={title} className="flex gap-4 bg-gray-800 rounded-xl p-6">
              <Icon aria-hidden="true" className="shrink-0 mt-1 text-2xl text-cyan-400" />
              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
