import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About North Central Tree Care",
  description:
    "North Central Tree Care handles removals, pruning, and storm cleanup for the mill cities and hill towns of North Central Massachusetts.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">About</p>
          <h1>A crew for the trees between the mill cities and the state line.</h1>
          <p className="lede">
            {site.name} is built for the jobs that show up on Route 2 and north of it: tall white pines, street trees over slate, camp roads, and ice-storm failures.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>How we work</h2>
          <p>
            Cuts are planned to ANSI A300. Climbers work to the Z133 safety standard. That is a method, not a slogan. It means reductions go back to a lateral that can take the lead, and nobody is in a tree that is still holding a live wire.
          </p>
          <p>
            Ask for the certificate of insurance before we start, including liability and workers’ compensation. You should have that page for any crew on a house lot. We send it when you ask.
          </p>
          <h2>What we will not do</h2>
          <ul className="checklist">
            <li>Top a tree and call it a pruning.</li>
            <li>Climb a tree that is still energized by a utility line.</li>
            <li>Grind a stump through a service the flags have not cleared.</li>
            <li>Clear a wet bank or a stream edge and hope the conservation commission does not notice.</li>
            <li>Quote a crane job from a single photo of the crown.</li>
          </ul>
          <h2>Where the work is</h2>
          <p>
            Fitchburg, Leominster, Gardner, Westminster, Ashburnham, Lunenburg, Townsend, Sterling, Clinton, Lancaster, Winchendon, Athol, Ashby, Templeton, Hubbardston, Princeton, Shirley, Pepperell, Royalston, Phillipston, Bolton, and Berlin each have a local page, because the lots are different enough to write about. Ayer, Groton, Harvard, and the towns between them are on the same schedule.
          </p>
          <p>
            There is no storefront address on this site. We are a service-area crew. The estimate happens in your yard.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
