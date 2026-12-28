import Link from "next/link";
import Seo from "../../components/Seo";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { lab, designs } from "../../data/lab";

// In development every design is shown, with a "Not ready" label on the unfinished ones.
// In production only designs with ready: true are shown.
// (NODE_ENV is the same on the server and in the browser, so there is no hydration mismatch.)
const isDev = process.env.NODE_ENV === "development";

export default function CssLab() {
  const shown = designs.filter((d) => d.ready || isDev);

  return (
    <>
      <Seo title={`${lab.title} | Zia Ullah`} description={lab.intro} path="/css-lab" />
      <Navbar />
      <main className="pt-20">
        <header className="py-16 text-center">
          <div className="wrap">
            <h1 className="text-4xl md:text-5xl font-bold text-white">{lab.title}</h1>
            <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">{lab.intro}</p>
          </div>
        </header>

        <section className="pb-20">
          <div className="wrap">
            {shown.length === 0 ? (
              <p className="text-center text-gray-400">No designs are ready yet.</p>
            ) : (
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {shown.map((d) => (
                  <li key={d.slug} className="flex flex-col bg-gray-900 rounded-xl p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-xl font-semibold text-white">{d.name}</h2>
                      {!d.ready && <span className="shrink-0 px-2 py-0.5 rounded bg-amber-300 text-gray-900 text-sm font-semibold">Not ready</span>}
                    </div>
                    <p className="mt-2 mb-5">{d.text}</p>
                    <Link href={`/css-lab/${d.slug}`} className="btn-outline mt-auto self-start">
                      Open design<span className="sr-only">: {d.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
