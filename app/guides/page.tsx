import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Tree Care Guides for North Central Massachusetts",
  description:
    "Local guides on ice-storm damage, white pines, emerald ash borer, and hazard trees in North Central Massachusetts.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Field guides</p>
          <h1>Tree care guides for North Central Massachusetts</h1>
          <p className="lede">
            Written for homeowners in Fitchburg, Leominster, Gardner, and the hill towns, not recycled from a national tree blog.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap guide-list">
          {guides.map((guide) => (
            <article key={guide.slug} className="card">
              <p className="eyebrow">{guide.date}</p>
              <h2>
                <Link href={`/guides/${guide.slug}`}>{guide.h1}</Link>
              </h2>
              <p>{guide.lede}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
