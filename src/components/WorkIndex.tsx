"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import Arrow from "./Arrow";

const IndexLink = motion.create(Link);

const entries = [
  { href: "/professional#projects", label: "Projects" },
  { href: "/professional#experience", label: "Career" },
  { href: "/professional#skills", label: "Technical skills" },
];

export default function WorkIndex() {
  const reduceMotion = useReducedMotion();

  return (
    <nav className="work-index" aria-label="Work index">
      <p className="work-index-title">Work index</p>
      <ul>
        {entries.map(({ href, label }) => (
          <li key={href}>
            <IndexLink
              href={href}
              initial={false}
              whileHover={reduceMotion ? undefined : "active"}
              whileFocus={reduceMotion ? undefined : "active"}
              whileTap={reduceMotion ? undefined : "pressed"}
            >
              {label}
              <motion.span
                className="link-icon"
                variants={{ active: { x: 4 }, pressed: { x: 0 } }}
                transition={{ type: "spring", stiffness: 450, damping: 34 }}
              >
                <Arrow />
              </motion.span>
            </IndexLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
