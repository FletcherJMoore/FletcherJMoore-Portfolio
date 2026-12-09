"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const primaryLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/messages", label: "Messages" },
];

const editorLinks = [
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/credentials", label: "Education & certifications" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/stats", label: "Home stats" },
  { href: "/admin/hobbies", label: "Hobbies" },
  { href: "/admin/facts", label: "Fun facts" },
  { href: "/admin/contact", label: "Contact info" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const editing = editorLinks.some(({ href }) => pathname === href);

  function renderLinks(links: typeof primaryLinks) {
    return links.map(({ href, label }) => (
      <li key={href}>
        <Link href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
      </li>
    ));
  }

  return (
    <nav aria-label="Admin navigation" className="admin-nav">
      <ul className="admin-nav-main">{renderLinks(primaryLinks)}</ul>
      <details open={editing}>
        <summary>Edit portfolio</summary>
        <ul>{renderLinks(editorLinks)}</ul>
      </details>
    </nav>
  );
}
