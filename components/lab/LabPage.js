import Link from "next/link";
import Seo from "../Seo";
import { getDesign, lab } from "../../data/lab";

// The frame around one 2023 design (new code, not part of the design).
// - A small "Back to CSS Lab" bar in the normal page flow, so it never covers the design.
// - A hidden h1 for screen readers.
// - .lab-stage brings back the old base text size (see styles/lab.css).
// - Some designs are wider than a phone. overflow-x-auto lets the design scroll
//   inside its own box, so the whole page does not scroll sideways.
// - clip: for a design that fits every screen and needs position: sticky. overflow-x-clip
//   also stops sideways scrolling, but does not make the stage a scroll box (which would
//   stop sticky from working).
export default function LabPage({ slug, children, clip = false }) {
  const design = getDesign(slug);
  return (
    <>
      <Seo title={`${design.name} | ${lab.title} | Zia Ullah`} description={`${design.text} ${lab.intro}`} path={`/css-lab/${slug}`} />
      <div className="bg-gray-900 border-b border-gray-700 px-4">
        <Link href="/css-lab" className="inline-flex items-center min-h-[44px] text-base text-gray-200 hover:text-cyan-300">
          ← Back to CSS Lab
        </Link>
      </div>
      <h1 className="sr-only">{design.name}</h1>
      <div className={`lab-stage ${clip ? "overflow-x-clip" : "overflow-x-auto"}`}>{children}</div>
    </>
  );
}
