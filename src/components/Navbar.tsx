"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Arrow from "./Arrow";

const links = [
  { href: "/", label: "Home" },
  { href: "/professional", label: "Work" },
  { href: "/personal", label: "Personal" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ name }: { name: string }) {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="site-shell site-nav">
        <Link href="/" className="wordmark">
          <span className="wordmark-symbol" aria-hidden="true" />
          {name}
        </Link>
        <ul className="site-nav-links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={href === "/contact" ? "nav-contact" : undefined}
              >
                {label}
                {href === "/contact" && <span className="link-icon"><Arrow /></span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
