import LabPage from "../../components/lab/LabPage";
import Dropdown from "../../components/lab/menus/Dropdown";

// Wrapper copied from my old pages/dropdown/index.js (without the old <Head>)
export default function DropdownSelectPage() {
  return (
    <LabPage slug="dropdown-select">
      <main className="min-h-screen top-[12rem] bg-[#020410]" >
        
       <section className="pt-[3.5rem] ">
        <Dropdown/>
       </section>
      </main>
    </LabPage>
  );
}
