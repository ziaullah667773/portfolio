import LabPage from "../../components/lab/LabPage";
import SignupSignin from "../../components/lab/signin/SignupSignin";
import Nav3 from "../../components/lab/signin/Nav3";

// Wrapper copied from my old pages/signupsigninpages/index.js (without the old <Head>)
export default function SunsetSignInPage() {
  return (
    <LabPage slug="sunset-sign-in">
      <main className="min-h-screen top-[12rem] bg-[#020410]" >
        
       <section className="pt-[3.5rem] ">
       <Nav3/>
       <SignupSignin/>
       </section>
      </main>
    </LabPage>
  );
}
