import Heading from "./Heading";
import { nowLearning, shopSkills, techSkills } from "../data/portfolio";

const LEVELS = { 1: "Beginner", 2: "Intermediate", 3: "Advanced" };

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="wrap">
        <Heading first="My" second="Skills" sub="Web development and online selling" />
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techSkills.map(({ name, Icon, level }) => {
            const percent = (level / 3) * 100;
            return (
              <li key={name} className="flex flex-col items-center text-center border-2 border-cyan-700 bg-gray-800 rounded-xl px-3 py-6">
                <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: `conic-gradient(#0891b2 ${percent}%, #374151 ${percent}%)` }}>
                  <div className="w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center text-4xl text-white"><Icon aria-hidden="true" /></div>
                </div>
                <h3 className="mt-4 font-semibold text-white">{name}</h3>
                <p className="text-gray-400 text-base">{LEVELS[level]}</p>
              </li>
            );
          })}
        </ul>
        <h3 className="mt-14 text-center text-2xl font-semibold text-white">Selling online</h3>
        <ul className="mt-6 flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {shopSkills.map((s) => <li key={s} className="px-4 py-2 rounded-full bg-gray-700 text-gray-100">{s}</li>)}
        </ul>
        {/* Small box: what I am learning now */}
        <p className="mt-12 max-w-2xl mx-auto bg-gray-800 border-l-4 border-cyan-400 rounded-xl px-6 py-4 text-lg">
          <strong className="text-white">Now learning:</strong> {nowLearning}
        </p>
      </div>
    </section>
  );
}
