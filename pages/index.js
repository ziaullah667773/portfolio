import Seo from "../components/Seo";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import useReveal from "../components/useReveal";

export default function Home() {
  useReveal(); // fade-up for sections below the screen

  return (
    <>
      <Seo
        title="Zia Ullah | E-commerce Manager & Web Developer"
        description="Zia Ullah manages fashion shops on TikTok Shop and Shopee in Malaysia, and helps build the websites and software that run them."
      />
      <Navbar />
      <Hero />
      {/* Real work comes before skills. Backgrounds alternate: 900, 800, 900, 800, 900. */}
      <main>
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
