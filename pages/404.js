import Head from "next/head";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Seo from "../components/Seo";

// Shown when a page does not exist.
export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Zia Ullah" description="This page does not exist. Go back to Zia Ullah’s portfolio." path="/404" />
      <Head>
        {/* Search engines should not list this page. */}
        <meta name="robots" content="noindex" />
      </Head>
      <Navbar />
      <main className="pt-20 min-h-[70vh] flex items-center">
        <div className="wrap text-center py-16">
          <p className="text-6xl font-bold text-cyan-400">404</p>
          <h1 className="mt-4 text-4xl font-bold text-white">Page not found</h1>
          <p className="mt-4 text-lg text-gray-300">This page does not exist, or it has moved.</p>
          <Link href="/" className="btn-primary mt-8">Back to home</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
