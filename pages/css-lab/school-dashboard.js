import LabPage from "../../components/lab/LabPage";
import Layout from "../../components/lab/school/Layout2";
import Dashboard from "../../components/lab/school/Dashboard";
import Students from "../../components/lab/school/Students";

// Wrapper copied from my old pages/schoolmanagementsystem/index.js (without the old <Head>,
// and without the unused next/font Inter and aos imports).
// Added in 2026: the white host (the old site had a white page with black text) and
// <Layout> (old Layout2.js), which holds Nav2, the menu whose links go to #home and #students.
export default function SchoolDashboardPage() {
  return (
    <LabPage slug="school-dashboard">
      <div className="bg-white text-black">
        <Layout>
      <main className="min-h-screen top-[12rem]">

       <section className="pt-[3.5rem] ">
       <Dashboard/>
       <Students/>
       </section>
      </main>
        </Layout>
      </div>
    </LabPage>
  );
}
