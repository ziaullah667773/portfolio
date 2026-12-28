import LabPage from "../../components/lab/LabPage";
import NavLinks from "../../components/lab/menus/NavLinks";

// The mega menu lived inside my old site Navbar, which is not in old-designs.
// This dark bar is NEW: it only gives NavLinks a place to sit.
// "relative" makes the menu's "absolute top-20" open just under the bar.
export default function MegaMenuPage() {
  return (
    <LabPage slug="mega-menu">
      <section className="min-h-screen bg-[#020410] text-white">
        <nav className="relative md:flex md:items-center px-4 border-b border-gray-800">
          <NavLinks />
        </nav>
      </section>
    </LabPage>
  );
}
