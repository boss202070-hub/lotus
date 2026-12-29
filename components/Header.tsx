"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // close the mobile menu whenever the page changes
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header>
      <div className="wrap">
        <nav aria-label="Main">
          <Link className="logo" href="/" aria-label="Lotus Academy home">
            <Image src="/logo.png" alt="" width={220} height={183} style={{ height: 46, width: "auto" }} priority />
            <span>
              LOTUS ACADEMY<small>A Place to Earn Your Wings</small>
            </span>
          </Link>
          <ul className={`links${open ? " open" : ""}`} id="links">
            {NAV.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className={isActive(href) ? "act" : undefined} aria-current={isActive(href) ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn p nav-cta" href="/contact">Admission Enquiry</Link>
          <button className="burger" aria-label="Open menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen((o) => !o)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
