import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";
import { services } from "@/lib/services";
import { phoneHref, site } from "@/lib/site";
import { getNearbyTowns, getTown, towns } from "@/lib/towns";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return towns.map((town) => ({ slug: town.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const town = getTown(slug);
  if (!town) return {};
  return {
    title: town.title,
    description: town.description,
    alternates: { canonical: `/service-areas/${town.slug}` },
    openGraph: {
      title: town.title,
      description: town.description,
      url: `/service-areas/${town.slug}`,
    },
  };
}

export default async function TownPage({ params }: Props) {
  const { slug } = await params;
  const town = getTown(slug);
  if (!town) notFound();

  const nearby = getNearbyTowns(town);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service areas", path: "/service-areas" },
          { name: town.name, path: `/service-areas/${town.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Tree service in ${town.name}, MA`,
          serviceType: "Tree service",
          description: town.description,
          url: `${site.url}/service-areas/${town.slug}`,
          areaServed: {
            "@type": "City",
            name: town.name,
            containedInPlace: { "@type": "State", name: "Massachusetts" },
          },
          provider: {
            "@type": "TreeService",
            name: site.name,
            telephone: site.phoneTel,
            url: site.url,
          },
        }}
      />
      <JsonLd data={faqJsonLd(town.faqs)} />
      <article>
        <header className="page-hero">
          <div className="wrap">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Service areas", href: "/service-areas" },
                { name: town.name },
              ]}
            />
            <p className="eyebrow">{town.county}</p>
            <h1>{town.h1}</h1>
            <p className="lede">{town.lede}</p>
            <div className="hero-actions">
              <a className="btn btn-gold" href={phoneHref}>
                Call {site.phoneDisplay}
              </a>
              <Link className="btn btn-ghost" href="/contact">
                Estimate in {town.name}
              </Link>
            </div>
          </div>
        </header>
        <div className="wrap prose-layout">
          <div className="prose">
            <h2>Trees and lots in {town.name}</h2>
            <p>{town.conditions}</p>
            <h2>Work we do here</h2>
            <p>{town.work}</p>
            <h2 id="tree-removal">Tree removal in {town.name}</h2>
            <p>{town.removal}</p>
            <h2 id="tree-pruning">Tree pruning in {town.name}</h2>
            <p>{town.pruning}</p>
            <h2 id="stump-grinding">Stump grinding in {town.name}</h2>
            <p>{town.stump}</p>
            <h2 id="emergency-tree-service">Emergency tree service in {town.name}</h2>
            <p>{town.storm}</p>
            <h2>Getting equipment in</h2>
            <p>{town.access}</p>
            <h2>Parts of town this covers</h2>
            <p>{town.places}</p>
            <h2>Services available in {town.name}</h2>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>
                    {service.name} in {town.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2>{town.name} tree service questions</h2>
            <FaqList faqs={town.faqs} />
          </div>
          <aside className="aside">
            <div className="aside-card">
              <h2>Nearby towns</h2>
              <ul>
                {nearby.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/service-areas/${item.slug}`}>
                      Tree service in {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p>
                <Link href="/service-areas">All towns</Link>
              </p>
            </div>
            <div className="aside-card">
              <h2>Before you call</h2>
              <p>Have the street, what the tree is near, and whether anything is already on the house.</p>
            </div>
          </aside>
        </div>
      </article>
      <CtaBand
        title={`On-site estimates in ${town.name}.`}
        body="Storm damage on a house jumps the line. Routine pruning and stump grinding get a scheduled walkthrough."
      />
    </>
  );
}
