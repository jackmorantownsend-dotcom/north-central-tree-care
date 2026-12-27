import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { guides } from "@/lib/guides";
import { localBusinessJsonLd } from "@/lib/schema";
import { services } from "@/lib/services";
import { phoneHref, site } from "@/lib/site";
import { towns } from "@/lib/towns";

export const metadata: Metadata = {
  title: {
    absolute: "Tree Service in North Central Massachusetts | North Central Tree Care",
  },
  description: site.description,
  alternates: { canonical: "/" },
};

const steps = [
  {
    n: "01",
    title: "Call with the town and the target",
    body: "House, wires, driveway, fence, or already on a structure. That is enough to know whether this is a storm call or a scheduled walkthrough.",
  },
  {
    n: "02",
    title: "Walk the tree before naming a price",
    body: "Diameter, lean, access, septic, and where the truck can sit decide the method. A photo gets us to the driveway. The yard gets you the quote.",
  },
  {
    n: "03",
    title: "Do the work and leave the ground usable",
    body: "Brush chipped, wood hauled or bucked for the stove, stump ground if you asked for it. Ruts and surprise toppings are not part of the job.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <section className="home-hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Tree service · North Central Massachusetts</p>
            <h1>Tree service in North Central Massachusetts</h1>
            <p className="lede">
              {site.name} removes, prunes, and cleans up trees from Fitchburg and Leominster through Gardner, the Wachusett towns, and Athol. Ice, white pine, tight yards, and long driveways are the normal week on mill-city lots, lake roads, and hill-town properties.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href={phoneHref}>
                Call {site.phoneDisplay}
              </a>
              <Link className="btn btn-ghost" href="/service-areas">
                Find your town
              </Link>
            </div>
          </div>
          <aside className="scope-card">
            <h2>What we look at before we quote</h2>
            <ol>
              <li>What the tree would hit if it failed today.</li>
              <li>Wires, roofs, septic, stone walls, and the neighbor.</li>
              <li>Whether the truck can reach the tree without ruining the yard.</li>
              <li>Wood left for the stove, or hauled away.</li>
            </ol>
          </aside>
        </div>
      </section>

      <div className="wrap">
        <nav className="town-strip" aria-label="Towns">
          {towns.map((town) => (
            <Link key={town.slug} href={`/service-areas/${town.slug}`}>
              {town.name}
            </Link>
          ))}
        </nav>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>The work, named plainly.</h2>
            <p className="muted">
              Tree removal, pruning, stump grinding, emergency storm work, lot clearing, and cabling. Every job is quoted on site.
            </p>
          </div>
          <div className="service-index">
            {services.map((service, index) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <strong>{service.name}</strong>
                  {service.description}
                </span>
                <span className="arrow">View</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">This region</p>
            <h2>North Central trees fail in local ways.</h2>
          </div>
          <div className="local-grid">
            <article className="panel">
              <h3>Ice and white pine</h3>
              <p>
                Gardner, Ashburnham, Westminster, and Winchendon grow tall white pine on exposed ground. Ice loads the crown and opens weak forks. The 2008 ice storm is still the benchmark, and smaller versions show up most winters.
              </p>
            </article>
            <article className="panel">
              <h3>Mill-city yards</h3>
              <p>
                Fitchburg, Leominster, and Clinton leave almost no place to drop a tree. The work is sectional, often from a climb or a street crane, with a neighbor’s roof in the landing zone.
              </p>
            </article>
            <article className="panel">
              <h3>Ash, hemlock, and walls</h3>
              <p>
                Emerald ash borer has made rural ash brittle. Hemlock woolly adelgid shows up on the lake roads. Stone walls and septic fields decide how a stump gets ground.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How a job goes</p>
            <h2>Three steps, no theater.</h2>
          </div>
          <div className="step-grid">
            {steps.map((step) => (
              <article key={step.n} className="step">
                <em>{step.n}</em>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Field notes</p>
            <h2>Read this before you hire anyone with a saw.</h2>
            <p>
              These are the questions neighbors ask after a storm, before they buy a house, or when an ash starts thinning from the top. They are written for this region, not for a generic national blog.
            </p>
          </div>
          <div className="guide-list">
            {guides.map((guide) => (
              <article key={guide.slug} className="card">
                <h3>
                  <Link href={`/guides/${guide.slug}`}>{guide.h1}</Link>
                </h3>
                <p>{guide.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
