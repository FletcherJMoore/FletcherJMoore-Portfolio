import Link from "next/link";

export default function Footer({
  name,
  github,
  linkedin,
}: {
  name: string;
  github: string;
  linkedin: string;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <p>© {year} {name}. Built with Next.js.</p>
        <nav aria-label="Footer">
          <a href={github} target="_blank" rel="noopener noreferrer" className="text-link">GitHub</a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn</a>
          <Link href="/contact" className="text-link">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
