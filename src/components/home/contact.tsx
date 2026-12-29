import { siteConfig, type ContactContent } from "@/site.config";
import { CtaLink } from "@/components/cta-link";
import { getSocialLinks } from "@/components/social-links";

/** `content` overrides the default (home.contact) text, button and links. Used by audience views. */
export function ContactSection({ kicker, content }: { kicker: string; content?: ContactContent }) {
  const d = siteConfig.home.contact;
  const c: ContactContent = content ?? { headline: [d.headline[0], d.headline[1]], text: d.text, primaryCta: { href: "/contact", label: d.ctaLabel }, links: ["email"] };
  const links = getSocialLinks().filter((l) => c.links.includes(l.key as ContactContent["links"][number]));
  return (
    <section className="contact-cta container">
      <div><span className="eyebrow">{kicker}</span><h2>{c.headline[0]}<br /><em>{c.headline[1]}</em></h2><p>{c.text}</p></div>
      <div className="contact-actions">
        <CtaLink className="button button-dark" cta={c.primaryCta} />
        {links.map((l) => (
          <a key={l.key} href={l.href} className="contact-email" {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}><l.icon size={15} /> {l.key === "email" ? l.display : l.key === "cv" ? "Download CV (PDF)" : l.label}</a>
        ))}
      </div>
    </section>
  );
}
