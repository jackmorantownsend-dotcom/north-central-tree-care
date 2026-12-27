import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { getGuide, guides } from "@/lib/guides";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ])}
      />
      <JsonLd data={articleJsonLd(guide)} />
      <article>
        <header className="page-hero">
          <div className="wrap">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Guides", href: "/guides" },
                { name: guide.title },
              ]}
            />
            <p className="eyebrow">{guide.date}</p>
            <h1>{guide.h1}</h1>
            <p className="lede">{guide.lede}</p>
          </div>
        </header>
        <div className="wrap prose-layout">
          <div className="prose">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
          <aside className="aside">
            <div className="aside-card">
              <h2>More guides</h2>
              <ul>
                {guides
                  .filter((item) => item.slug !== guide.slug)
                  .map((item) => (
                    <li key={item.slug}>
                      <Link href={`/guides/${item.slug}`}>{item.title}</Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>
      <CtaBand title="If the tree in the article is the tree in your yard, call." />
    </>
  );
}
