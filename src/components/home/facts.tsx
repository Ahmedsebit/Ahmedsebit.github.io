import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { getSocialLinks } from "@/components/social-links";

/** "At a glance" panel for recruiters: the answers they look for first. */
export function FactsSection({ kicker }: { kicker: string }) {
  const facts = siteConfig.profile.facts.filter((f) => f.value);
  const links = getSocialLinks().filter((l) => ["cv", "linkedin", "github", "email"].includes(l.key));

  return (
    <section className="facts-band">
      <div className="container facts-layout">
        <span className="eyebrow">{kicker}</span>
        <dl className="facts-grid">
          {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
        <div className="facts-links">
          {links.map((l) => (
            <a key={l.key} href={l.href} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}><l.icon size={14} /> {l.key === "cv" ? "Download CV" : l.label} <ArrowUpRight size={12} /></a>
          ))}
        </div>
      </div>
    </section>
  );
}
