import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Tree Services in North Central Massachusetts",
  description:
    "Tree removal, pruning, stump grinding, emergency storm work, lot clearing, and cabling for North Central Massachusetts.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1>Tree services in North Central Massachusetts</h1>
          <p className="lede">
            Removal, pruning, grinding, storm response, clearing, and support for trees worth keeping. Pick the job that matches the tree, then tell us the town.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap card-grid">
          {services.map((service) => (
            <article key={service.slug} className="card">
              <h2>
                <Link href={`/services/${service.slug}`}>{service.name}</Link>
              </h2>
              <p>{service.lede}</p>
              <p>
                <Link className="text-link" href={`/services/${service.slug}`}>
                  Read how this job works
                </Link>
              </p>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
