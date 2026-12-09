import Image from "next/image";
import Link from "next/link";
import Arrow from "./Arrow";
import WorkIndex from "./WorkIndex";

type HeroProps = {
  name: string;
  role: string;
  tagline: string;
};

export default function Hero({ name, role, tagline }: HeroProps) {
  return (
    <section className="site-shell hero">
      <div>
        <h1>{name}</h1>
        {role && <p className="hero-role">{role}</p>}
        <p className="hero-description">{tagline}</p>
        <div className="actions">
          <Link href="/professional" className="button button-primary">
            View my work
            <span className="link-icon"><Arrow /></span>
          </Link>
          <Link href="/contact" className="text-link">Get in touch</Link>
        </div>
      </div>
      <div className="hero-art">
        <Image
          src="/cobalt-facade.webp"
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1280px) 53vw, 650px"
          preload
        />
        <WorkIndex />
      </div>
    </section>
  );
}
