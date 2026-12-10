"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export default function InboxFilters({
  filters,
}: {
  filters: { href: string; label: string; active: boolean }[];
}) {
  const reduceMotion = useReducedMotion();

  return (
    <nav aria-label="Filter messages" className="inbox-filters">
      {filters.map(({ href, label, active }) => (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          scroll={false}
        >
          {label}
          {active && (
            <motion.span
              aria-hidden="true"
              className="inbox-filter-indicator"
              layoutId={reduceMotion ? undefined : "inbox-filter"}
              initial={false}
              transition={{ type: "spring", stiffness: 420, damping: 38 }}
            />
          )}
        </Link>
      ))}
    </nav>
  );
}
