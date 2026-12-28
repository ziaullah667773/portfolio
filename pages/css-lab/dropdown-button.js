import LabPage from "../../components/lab/LabPage";
import Dropdown2 from "../../components/lab/menus/Dropdown2";

// Wrapper copied from my old pages/dropdown/dropdown2.js
export default function DropdownButtonPage() {
  return (
    <LabPage slug="dropdown-button">
      <section className="min-h-screen top-[12rem] bg-[#020410]">
        <Dropdown2/>
      </section>
    </LabPage>
  );
}
