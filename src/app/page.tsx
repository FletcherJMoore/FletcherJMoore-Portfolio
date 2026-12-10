import Link from "next/link";
import Arrow from "@/components/Arrow";
import Hero from "@/components/Hero";
import { getSettings, getStats, getSkillGroups } from "@/lib/content";
import { portfolioIntro, site as sampleSite, homeStats } from "@/lib/data";

export const dynamic = "force-dynamic";

const sections = [
  {
    href: "/professional",
    title: "Professional",
    description: "Career, projects, education, certifications, and the skills behind them.",
  },
  {
    href: "/personal",
    title: "Personal",
    description: "Hobbies, interests, and a little about who I am outside of work.",
  },
];

export default async function Home() {
  const [site, stats, skillGroups] = await Promise.all([
    getSettings(),
    getStats(),
    getSkillGroups(),
  ]);
  const role = site.role === sampleSite.role ? "" : site.role;
  const tagline = site.tagline === sampleSite.tagline
    ? portfolioIntro
    : site.tagline;
  const hasSampleStats = stats.every(({ label, value }) =>
    homeStats.some((sample) => sample.label === label && sample.value === value)
  );
  const skills = [...new Set(skillGroups.flatMap(({ skills }) => skills))];

  return (
    <>
      <Hero name={site.name} role={role} tagline={tagline} />

      <section className="site-shell home-overview" aria-labelledby="overview-title">
        <div className="section-heading">
          <h2 id="overview-title">Explore the portfolio</h2>
        </div>
        <div className="overview-links">
          {sections.map(({ href, title, description }) => (
            <Link key={href} href={href} className="overview-link">
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="link-icon"><Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="site-shell home-details" aria-labelledby="background-title">
        <div className="section-heading">
          <h2 id="background-title">Background</h2>
        </div>
        <div>
          {hasSampleStats && <p className="sample-note">Sample statistics</p>}
          <dl className="stats">
            {stats.map(({ label, value }, index) => (
              <div key={index}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="small-heading">Skills</h3>
          <ul className="skill-tags">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      </section>

      <section className="site-shell contact-band">
        <div>
          <h2>Have a project in mind?</h2>
          <p>Available for new opportunities.</p>
        </div>
        <Link href="/contact" className="button button-inverse">
          Get in touch
          <span className="link-icon"><Arrow /></span>
        </Link>
      </section>
    </>
  );
}
