"use client";

import Link from "next/link";
import { useState } from "react";
import { Mark } from "@/components/Mark";
import { phoneHref, site } from "@/lib/site";

const links = [
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service areas" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="utility">
        <div className="wrap utility-inner">
          <p>On-site estimates from Fitchburg to Athol</p>
          <p>{site.hours}</p>
        </div>
      </div>
      <div className="wrap header-bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Mark className="mark mark-on-paper" />
          <span>
            <strong>North Central</strong>
            <em>Tree Care</em>
          </span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "site-nav open" : "site-nav"}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a className="nav-phone" href={phoneHref} onClick={() => setOpen(false)}>
            {site.phoneDisplay}
          </a>
        </nav>
        <a className="btn btn-gold header-phone" href={phoneHref}>
          {site.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
