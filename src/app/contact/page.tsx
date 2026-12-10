import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Arrow from "@/components/Arrow";
import ContactForm from "@/components/ContactForm";
import { getContactMethods, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };
export const dynamic = "force-dynamic";

function Icon({ name }: { name: string }) {
  const common = "h-5 w-5";
  switch (name) {
    case "linkedin":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={common}>
          <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8h4V24h-4V8Zm7 0h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.65 1.8-2.65 3.65V24h-4V8Z" />
        </svg>
      );
    case "github":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={common}>
          <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7 0-.7 0-.7 1.2.1 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 5 18 5.3 18 5.3c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
        </svg>
      );
    default:
      return null;
  }
}

export default async function ContactPage() {
  const [methods, site] = await Promise.all([
    getContactMethods(),
    getSettings(),
  ]);

  const privateEmail = site.email.trim().toLowerCase();
  const contactMethods = methods.filter(({ label, href, value, icon }) => {
    const normalizedLabel = label.trim().toLowerCase();
    return icon !== "mail" && icon !== "location" &&
      normalizedLabel !== "email" && normalizedLabel !== "location" &&
      !href.trim().toLowerCase().startsWith("mailto:") &&
      (!privateEmail || !value.toLowerCase().includes(privateEmail));
  });

  return (
    <>
      <PageHeader
        title="Contact"
        intro="Have a project, an opportunity, or a question? I’d love to hear from you."
      />

      <div className="site-shell page-content contact-layout">
        <section aria-labelledby="message-title">
          <h2 id="message-title">Write a message</h2>
          <ContactForm submissionId={randomUUID()} />
        </section>
        {contactMethods.length > 0 && (
          <section aria-labelledby="contact-methods-title">
            <h2 id="contact-methods-title">Find me elsewhere</h2>
            <ul className="ruled-list contact-methods">
              {contactMethods.map((method, index) => {
                const details = (
                  <>
                    <Icon name={method.icon} />
                    <div>
                      <p className="contact-method-label">{method.label}</p>
                      <p className="body-copy">{method.value}</p>
                    </div>
                  </>
                );
                const external = /^https?:/i.test(method.href);

                return (
                  <li key={index}>
                    {method.href && method.href !== "#" ? (
                      <a
                        href={method.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="contact-method"
                      >
                        {details}
                        <span className="link-icon"><Arrow diagonal={external} /></span>
                      </a>
                    ) : (
                      <div className="contact-method">{details}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
