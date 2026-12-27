import Link from "next/link";
import { phoneHref, site } from "@/lib/site";

export function CtaBand({
  title = "Walk the tree with us before anyone starts a saw.",
  body = "Tell us the town, what the tree is close to, and whether any part is already on a structure. We will set an on-site estimate.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="hero-actions">
          <a className="btn btn-gold" href={phoneHref}>
            Call {site.phoneDisplay}
          </a>
          <Link className="btn btn-ghost" href="/contact">
            Request an estimate
          </Link>
        </div>
      </div>
    </section>
  );
}
