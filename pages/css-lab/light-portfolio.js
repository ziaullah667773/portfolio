import { Poppins, Paprika } from "next/font/google";
import LabPage from "../../components/lab/LabPage";
import Nav1 from "../../components/lab/portfolio/Nav1";
import Hero from "../../components/lab/portfolio/Hero";
import Services from "../../components/lab/portfolio/Services";
import Hireme from "../../components/lab/portfolio/Hireme";

// Fixed in 2026: the fonts Poppins and Paprika were never loaded. next/font loads them for
// this page only, and font-Poppins / font-Paprika (tailwind.config.js) use these variables.
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-poppins" });
const paprika = Paprika({ subsets: ["latin"], weight: "400", variable: "--font-paprika" });

// Added in 2026: my old portfolio page file is not in old-designs, only its components.
// This host shows the four components in the order of the old menu (home, ..., services, ...),
// on a white page with black text like the old site.
export default function LightPortfolioPage() {
  return (
    <LabPage slug="light-portfolio">
      <main className={`${poppins.variable} ${paprika.variable} bg-white text-black`}>
        <Nav1 />
        <Hero />
        <Services />
        <Hireme />
      </main>
    </LabPage>
  );
}
