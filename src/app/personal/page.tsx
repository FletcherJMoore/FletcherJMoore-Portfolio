import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Arrow from "@/components/Arrow";
import { getHobbies, getFunFacts, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Personal" };
export const dynamic = "force-dynamic";

export default async function PersonalPage() {
  const [hobbies, funFacts, site] = await Promise.all([
    getHobbies(),
    getFunFacts(),
    getSettings(),
  ]);

  return (
    <>
      <PageHeader
        title="Personal"
        intro="A little about what I do outside of work."
      />
      <div className="site-shell page-content personal-content">
        {site.aboutMe && (
          <section className="detail-section" aria-labelledby="about-title">
            <h2 id="about-title">About me</h2>
            <p className="feature-copy">{site.aboutMe}</p>
          </section>
        )}

        <section className="detail-section" aria-labelledby="hobbies-title">
          <h2 id="hobbies-title">Hobbies &amp; interests</h2>
          <div className="ruled-list">
            {hobbies.map((hobby, index) => (
              <article className="hobby-row" key={index}>
                <h3>{hobby.title}</h3>
                <p className="body-copy">{hobby.description}</p>
              </article>
            ))}
          </div>
        </section>

        {funFacts.length > 0 && (
          <section className="detail-section" aria-labelledby="facts-title">
            <h2 id="facts-title">Quick facts</h2>
            <ul className="ruled-list facts-list">
              {funFacts.map((fact, index) => <li key={index}>{fact}</li>)}
            </ul>
          </section>
        )}

        <section className="contact-band">
          <div>
            <h2>Let’s be friends</h2>
            <p>If any of this resonates, I’d love to connect.</p>
          </div>
          <Link href="/contact" className="button button-inverse">
            Say hello
            <span className="link-icon"><Arrow /></span>
          </Link>
        </section>
      </div>
    </>
  );
}
