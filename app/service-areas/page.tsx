import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { alsoServed, towns } from "@/lib/towns";

export const metadata: Metadata = {
  title: "Tree Service Areas in North Central Massachusetts",
  description:
    "Tree service towns across North Central Massachusetts, from Fitchburg, Leominster, and Gardner to Clinton, Winchendon, and Athol.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Service area</p>
          <h1>Tree service areas in North Central Massachusetts</h1>
          <p className="lede">
            Each town page describes the trees, the lots, and the access we actually plan for. That is more useful than a list of city names with the same paragraph swapped in.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="town-directory">
            {towns.map((town) => (
              <Link key={town.slug} href={`/service-areas/${town.slug}`}>
                <h2>
                  {town.name}, MA
                </h2>
                <p>{town.lede}</p>
              </Link>
            ))}
          </div>
          <div className="also">
            <h2>Also on the schedule</h2>
            <p>
              {alsoServed.join(", ")} are inside the same driving range. If your road is not listed and you are between Route 2 and the New Hampshire line, call and we will tell you straight.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
