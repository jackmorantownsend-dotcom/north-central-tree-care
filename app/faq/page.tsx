import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/lib/faq";
import { faqJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Tree Service FAQ for North Central Massachusetts",
  description:
    "Answers on estimates, insurance, permits, Dig Safe, storm calls, and firewood for tree service in North Central Massachusetts.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">FAQ</p>
          <h1>Questions people ask before they hire a tree crew.</h1>
          <p className="lede">
            Straight answers on towns, estimates, wires, stumps, and what counts as an emergency in North Central Massachusetts.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <FaqList faqs={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
