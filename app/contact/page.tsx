import type { Metadata } from "next";
import { EstimateForm } from "@/components/EstimateForm";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessJsonLd } from "@/lib/schema";
import { phoneHref, site } from "@/lib/site";
import { alsoServed, towns } from "@/lib/towns";

export const metadata: Metadata = {
  title: "Request a Tree Service Estimate",
  description:
    "Call or email North Central Tree Care for an on-site tree removal, pruning, stump, or storm estimate in North Central Massachusetts.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const townNames = [...towns.map((town) => town.name), ...alsoServed];

  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Tell us the town and what the tree is near.</h1>
          <p className="lede">
            For a tree on a house or across the only driveway, call. For everything else, call or send the note and we will set a walkthrough.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-card">
            <h2>Call</h2>
            <p>
              <a href={phoneHref}>{site.phoneDisplay}</a>
            </p>
            <h2>Email</h2>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <h2>Hours</h2>
            <p>{site.hours}</p>
            <p>Storm damage on a structure is answered outside those hours. Yard cleanup waits for daylight.</p>
            <h2>Have ready</h2>
            <ul className="checklist">
              <li>Town and street.</li>
              <li>House, wires, fence, septic, or open yard.</li>
              <li>Whether any part of the tree is already on a structure.</li>
              <li>If you want firewood left or everything hauled.</li>
            </ul>
          </div>
          <EstimateForm towns={townNames} />
        </div>
      </section>
    </>
  );
}
