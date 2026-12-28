import Link from "next/link";
import Seo from "../../components/Seo";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Heading from "../../components/Heading";
import StockDemo from "../../components/StockDemo";
import useReveal from "../../components/useReveal";
import DracarysHero from "../../components/dracarys/DracarysHero";
import FeatureCards from "../../components/dracarys/FeatureCards";
import SafetyPoints from "../../components/dracarys/SafetyPoints";
import CaseStudies from "../../components/dracarys/CaseStudies";
import HowIWork from "../../components/dracarys/HowIWork";
import { page, problem, steps, learned, builtWith } from "../../data/dracarys";

// The Dracarys project page. All text is in data/dracarys.js.
// Section backgrounds alternate gray-800 / gray-900; cards always use the other colour.
export default function DracarysPage() {
  useReveal(); // fade-up for sections below the screen

  return (
    <>
      <Seo title={`${page.title} | Zia Ullah`} description={page.description} path="/projects/dracarys" type="article" />
      <Navbar />
      <main className="pt-20">
        {/* 1. Title, facts, jump to demo (gray-800) */}
        <DracarysHero />

        {/* 2. The problem (gray-900) */}
        <section className="py-16 bg-gray-900">
          <div className="wrap">
            <Heading first="The" second="Problem" />
            <div className="max-w-2xl mx-auto text-center text-lg space-y-4">
              {problem.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
        </section>

        {/* 3. How one order works (gray-800) */}
        <section className="py-16">
          <div className="wrap">
            <Heading first="How one order" second="works" />
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((step, i) => (
                <li key={step} className="bg-gray-900 rounded-xl p-5">
                  <span className="w-10 h-10 rounded-full bg-cyan-700 text-white font-bold flex items-center justify-center">{i + 1}</span>
                  <p className="mt-4">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Try it: live demo with sample numbers (gray-900). The hero button jumps here. */}
        <section id="try-it" className="py-16 bg-gray-900">
          <div className="wrap">
            <Heading first="Try" second="it" sub="Order from any shop. All three shops always show the same number." />
            <StockDemo />
          </div>
        </section>

        {/* 5. What it does (gray-800) */}
        <FeatureCards />

        {/* 6. How we keep it safe (gray-900) */}
        <SafetyPoints />

        {/* 7. Two problems I worked on (gray-800) */}
        <CaseStudies />

        {/* 8. My part and how I work (gray-900) */}
        <HowIWork />

        {/* 9. What I learned (gray-800) */}
        <section className="py-16">
          <div className="wrap">
            <Heading first="What I" second="learned" />
            <ul className="grid md:grid-cols-3 gap-5">
              {learned.map((text) => (
                <li key={text} className="bg-gray-900 border-l-4 border-cyan-400 rounded-xl p-5 text-lg">{text}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10. Built with, and 11. buttons (gray-900) */}
        <section className="py-16 bg-gray-900">
          <div className="wrap max-w-3xl text-center">
            <Heading first="Built" second="with" />
            <ul className="flex flex-wrap justify-center gap-2">
              {builtWith.map((t) => <li key={t} className="px-3 py-1 rounded bg-gray-800 text-cyan-300 text-base">{t}</li>)}
            </ul>
            <div className="mt-12 flex flex-wrap gap-4 justify-center">
              <Link href="/#projects" className="btn-outline">Back to projects</Link>
              <Link href="/#contact" className="btn-primary">Contact me</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
