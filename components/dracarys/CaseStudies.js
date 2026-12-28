import Heading from "../Heading";
import { cases } from "../../data/dracarys";

// "Two problems I worked on": each as Problem / Action / Result. Section gray-800, cards gray-900.
export default function CaseStudies() {
  return (
    <section className="py-16">
      <div className="wrap">
        <Heading first="Two problems" second="I worked on" />
        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c) => (
            <article key={c.problem} className="bg-gray-900 rounded-xl p-6">
              <dl className="space-y-4">
                {[["Problem", c.problem], ["Action", c.action], ["Result", c.result]].map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-semibold text-cyan-300">{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
