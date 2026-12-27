import type { Faq } from "@/lib/services";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <article key={faq.q} className="faq-item">
          <h3>{faq.q}</h3>
          <p>{faq.a}</p>
        </article>
      ))}
    </div>
  );
}
