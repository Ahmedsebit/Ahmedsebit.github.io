import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/section-heading";

export function SkillsSection({ kicker }: { kicker: string }) {
  return (
    <section className="section container skills-section">
      <SectionHeading kicker={kicker} title="Toolkit." />
      <div className="skills-grid">
        {siteConfig.skills.map((g) => (
          <div className="skills-group" key={g.group}>
            <span className="eyebrow">{g.group}</span>
            <ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
