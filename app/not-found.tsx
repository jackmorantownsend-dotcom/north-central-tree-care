import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>That page is not on this site.</h1>
        <p className="lede">The tree might still be in the yard. The URL is not.</p>
        <div className="hero-actions">
          <Link className="btn btn-gold" href="/">
            Back home
          </Link>
          <Link className="btn btn-ghost" href="/service-areas">
            Find your town
          </Link>
        </div>
      </div>
    </section>
  );
}
