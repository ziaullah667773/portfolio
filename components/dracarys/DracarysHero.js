import { page, facts } from "../../data/dracarys";

// Top of the Dracarys page: the only h1, one line, three small facts, and a jump to the demo.
export default function DracarysHero() {
  return (
    <header className="py-16 text-center">
      <div className="wrap">
        <h1 className="text-4xl md:text-5xl font-bold text-white">{page.title}</h1>
        <p className="mt-4 text-xl text-gray-300 max-w-3xl mx-auto">{page.subtitle}</p>
        <dl className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="text-gray-400 leading-6">{f.label}</dt>
              <dd className="text-4xl md:text-5xl font-semibold text-cyan-400 mb-1">{f.value}</dd>
            </div>
          ))}
        </dl>
        <a href="#try-it" className="btn-primary mt-10">Try the stock demo</a>
      </div>
    </header>
  );
}
