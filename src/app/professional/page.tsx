import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PageHeader from "@/components/PageHeader";
import {
  getExperience,
  getProjects,
  getCredentials,
  getSkillGroups,
  getSettings,
} from "@/lib/content";

export const metadata: Metadata = { title: "Professional" };
export const dynamic = "force-dynamic";

const credentialSections = [
  { id: "credentials", label: "Education", type: "education" },
  { id: "certifications", label: "Certifications", type: "certification" },
] as const;

const sections = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Career" },
  { id: "goals", label: "Career goals" },
  ...credentialSections,
  { id: "skills", label: "Technical skills" },
];

export default async function ProfessionalPage() {
  const [experience, projects, credentials, skillGroups, site] =
    await Promise.all([
      getExperience(),
      getProjects(),
      getCredentials(),
      getSkillGroups(),
      getSettings(),
    ]);

  return (
    <>
      <PageHeader
        title="Professional"
        intro="Explore my projects, career experience, and the skills behind my work."
      />

      <div className="site-shell page-content">
        <nav className="page-index" aria-label="On this page">
          {sections.map(({ id, label }) => (
            <a href={`#${id}`} key={id}>{label}</a>
          ))}
        </nav>

        <section id="projects" className="detail-section" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <div className="ruled-list">
            {projects.map((project, index) => (
              <article key={index} className={`project-row project-${project.accent}`}>
                <div>
                  <h3>{project.name}</h3>
                  <ul className="skill-tags">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="body-copy">{project.blurb}</p>
                  <div className="inline-links">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`View live project: ${project.name}`}>
                        View live project
                        <span className="link-icon"><Arrow diagonal /></span>
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`View code: ${project.name}`}>
                        View code
                        <span className="link-icon"><Arrow diagonal /></span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="detail-section" aria-labelledby="experience-title">
          <h2 id="experience-title">Career</h2>
          <div className="ruled-list">
            {experience.map((job, index) => (
              <article
                className="career-row scroll-mt-6"
                id={job.company === "The Escape Game" && job.title === "Assistant Manager" ? "assistant-manager" : undefined}
                key={index}
              >
                <div className="career-meta">
                  {job.period && <p>{job.period}</p>}
                  {job.location && <p>{job.location}</p>}
                </div>
                <div>
                  <h3>{job.title}</h3>
                  <p className="company-name">{job.company}</p>
                  <p className="body-copy">{job.summary}</p>
                  {job.highlights.length > 0 && (
                    <ul className="bullet-list">
                      {job.highlights.map((highlight, index) => <li key={index}>{highlight}</li>)}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="goals" className="detail-section" aria-labelledby="goals-title">
          <h2 id="goals-title">Where I’m headed</h2>
          <p className="feature-copy">{site.careerGoals}</p>
        </section>

        {credentialSections.map(({ id, label, type }) => {
          const entries = credentials.filter((credential) => credential.type === type);
          const isEducation = type === "education";

          return (
            <section key={id} id={id} className="detail-section" aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`}>{label}</h2>
              <ul className="ruled-list">
                {entries.map(({ title, issuer, year }, index) => (
                  <li className="credential-row" key={index}>
                    <div>
                      <h3>{isEducation ? issuer : title}</h3>
                      <p className="body-copy">{isEducation ? title : issuer}</p>
                    </div>
                    {year && <p className="credential-meta">{year}</p>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <section id="skills" className="detail-section" aria-labelledby="skills-title">
          <h2 id="skills-title">Technical skills</h2>
          <div className="ruled-list">
            {skillGroups.map((group, index) => (
              <div className="skill-row" key={index}>
                <h3>{group.category}</h3>
                <ul className="skill-tags">
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-band">
          <div>
            <h2>Have a project in mind?</h2>
            <p>I’d love to hear about what you’re building.</p>
          </div>
          <Link href="/contact" className="button button-inverse">Contact me</Link>
        </section>
      </div>
    </>
  );
}
