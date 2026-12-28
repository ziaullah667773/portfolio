import LabPage from "../../components/lab/LabPage";
import AnimatedNav2 from "../../components/lab/menus/AnimatedNav2";

// Wrapper copied from my old pages/navbars/animatednav2.js
export default function UnderlineMenuPage() {
  return (
    <LabPage slug="underline-menu">
      <section className='min-h-screen top-[12rem] bg-slate-900'>
       <div className='pt-[3.5rem]'>
       <AnimatedNav2/>
       </div>
      </section>
    </LabPage>
  );
}
