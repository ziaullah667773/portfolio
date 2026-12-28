import LabPage from "../../components/lab/LabPage";
import AnimatedNav from "../../components/lab/menus/AnimatedNav";

// Wrapper copied from my old pages/navbars/index.js (without the old <Head>)
export default function GradientMenuPage() {
  return (
    <LabPage slug="gradient-menu">
      <main className="min-h-screen top-[12rem] bg-[#020410]" >
        
       <section className="pt-[3.5rem] ">
       <AnimatedNav/>
       </section>
      </main>
    </LabPage>
  );
}
