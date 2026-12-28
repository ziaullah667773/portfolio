import LabPage from "../../components/lab/LabPage";
import AnimatedNav3 from "../../components/lab/menus/AnimatedNav3";

// Wrapper copied from my old pages/navbars/animatednav3.js
export default function IconMenuPage() {
  return (
    <LabPage slug="icon-menu">
      <section className='min-h-screen top-[12rem] bg-black'>
        <div className='pt-[3.5rem]'>
          <AnimatedNav3/>
        </div>
      </section>
    </LabPage>
  );
}
