import Heading from "../Heading";
import { features } from "../../data/dracarys";

// "What it does": six cards. Section is gray-800, so the cards are gray-900.
export default function FeatureCards() {
  return (
    <section className="py-16">
      <div className="wrap">
        <Heading first="What it" second="does" />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ title, Icon, points }) => (
            <li key={title} className="bg-gray-900 rounded-xl p-6">
              <div className="flex items-center gap-3">
                <span className="shrink-0 w-11 h-11 rounded-full bg-cyan-700 text-white text-2xl flex items-center justify-center"><Icon aria-hidden="true" /></span>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
              </div>
              <ul className="mt-4 list-disc pl-5 space-y-1 marker:text-cyan-400">
                {points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
