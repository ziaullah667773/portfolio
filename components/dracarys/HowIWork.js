import Heading from "../Heading";
import { myPart, workSteps } from "../../data/dracarys";

// "My part and how I work": one paragraph and four numbered steps.
// Section is gray-900, so the step cards are gray-800.
export default function HowIWork() {
  return (
    <section className="py-16 bg-gray-900">
      <div className="wrap">
        <Heading first="My part and" second="how I work" />
        <p className="text-lg max-w-3xl mx-auto text-center">{myPart}</p>
        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workSteps.map((step, i) => (
            <li key={step} className="flex items-center gap-4 bg-gray-800 rounded-xl p-5">
              <span className="shrink-0 w-10 h-10 rounded-full bg-cyan-700 text-white font-bold flex items-center justify-center">{i + 1}</span>
              <span className="text-white font-medium">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
