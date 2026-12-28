import Image from "next/image";
import Link from "next/link";
import Heading from "./Heading";
import ShopMap from "./ShopMap";
import { dracarys, websites, profile } from "../data/portfolio";
import { lab } from "../data/lab";

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2 mt-5">
      {items.map((t) => <li key={t} className="px-3 py-1 rounded bg-gray-800 text-cyan-300 text-base">{t}</li>)}
    </ul>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="wrap">
        <Heading first="My" second="Projects" sub="Real work, used every day" />

        <article className="grid lg:grid-cols-2 gap-8 items-center bg-gray-900 rounded-2xl p-6 md:p-10">
          <div>
            <h3 className="text-3xl font-semibold text-white">Dracarys</h3>
            <p className="text-cyan-300 mt-1">One system for all our shops</p>
            <p className="mt-5">{dracarys.problem}</p>
            <ul className="mt-5 list-disc pl-5 space-y-1 marker:text-cyan-400">
              {dracarys.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-5"><strong className="text-white">My part:</strong> {dracarys.role}</p>
            <Tags items={dracarys.tech} />
            <Link href="/projects/dracarys" className="btn-primary mt-6">See how it works</Link>
          </div>
          <ShopMap />
        </article>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {websites.map((w) => (
            <article key={w.name} className="flex flex-col bg-gray-900 rounded-2xl p-5">
              <Image src={w.image} alt={`Home page of the ${w.name}`} width={879} height={560} className="rounded-xl" />
              <h3 className="text-2xl font-semibold text-white mt-6">{w.name}</h3>
              <p className="mt-2">{w.text}</p>
              <Tags items={w.tech} />
              <a href={w.url} className="btn-primary mt-6 self-start">Visit website</a>
            </article>
          ))}
        </div>

        {/* Optional CSS Lab card: shown only when profile.showLab is true */}
        {profile.showLab && (
          <article className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5 bg-gray-900 rounded-2xl p-6 md:p-8">
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-white">{lab.title}</h3>
              <p className="mt-2">{lab.card}</p>
            </div>
            <Link href="/css-lab" className="btn-outline self-start sm:self-center">Open CSS Lab</Link>
          </article>
        )}
      </div>
    </section>
  );
}
