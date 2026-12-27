import Link from "next/link";
import { Mark } from "@/components/Mark";
import { services } from "@/lib/services";
import { phoneHref, site } from "@/lib/site";
import { towns } from "@/lib/towns";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Mark className="mark mark-on-pine" />
          <p className="footer-name">{site.name}</p>
          <p>
            Tree removal, pruning, stump grinding, and storm cleanup for {site.region}.
          </p>
          <p>
            <a href={phoneHref}>{site.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>{site.hours}</p>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Towns</h2>
          <ul>
            {towns.map((town) => (
              <li key={town.slug}>
                <Link href={`/service-areas/${town.slug}`}>{town.name}, MA</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/guides">Field guides</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/contact">Request an estimate</Link>
            </li>
            <li>
              <Link href="/service-areas">Full service area</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>Serving North Central Massachusetts. No street address published. We come to the tree.</p>
        <p>&copy; {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
