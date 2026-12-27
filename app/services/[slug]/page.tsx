import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/schema";
import { getService, services } from "@/lib/services";
import { phoneHref, site } from "@/lib/site";
import { towns } from "@/lib/towns";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.name },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <article>
        <header className="page-hero">
          <div className="wrap">
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow">Services</p>
            <h1>{service.h1}</h1>
            <p className="lede">{service.lede}</p>
            <div className="hero-actions">
              <a className="btn btn-gold" href={phoneHref}>
                Call {site.phoneDisplay}
              </a>
              <Link className="btn btn-ghost" href="/contact">
                Request an estimate
              </Link>
            </div>
          </div>
        </header>
        <div className="wrap prose-layout">
          <div className="prose">
            {service.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
            <h2>Questions we hear</h2>
            <FaqList faqs={service.faqs} />
          </div>
          <aside className="aside">
            <div className="aside-card">
              <h2>Other services</h2>
              <ul>
                {services
                  .filter((item) => item.slug !== service.slug)
                  .map((item) => (
                    <li key={item.slug}>
                      <Link href={`/services/${item.slug}`}>{item.name}</Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="aside-card">
              <h2>Towns</h2>
              <ul>
                {towns.map((town) => (
                  <li key={town.slug}>
                    <Link href={`/service-areas/${town.slug}`}>
                      Tree service in {town.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p>
                <Link href="/service-areas">All service areas</Link>
              </p>
            </div>
          </aside>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
