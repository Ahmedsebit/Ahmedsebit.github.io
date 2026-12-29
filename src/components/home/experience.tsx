import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceSection({ kicker }: { kicker: string }) {
  return (
    <section className="section container">
      <SectionHeading kicker={kicker} title="Where I've worked." />
      <ol className="experience-list">
        {siteConfig.experience.map((e) => (
          <li className="experience-row" key={`${e.company}-${e.period}`}>
            <span className="experience-period mono">{e.period}</span>
            <div>
              <h3>{e.company} <em>· {e.role}</em></h3>
              {e.location && <span className="experience-location">{e.location}</span>}
              <ul>{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              {e.stack && <span className="project-stack">{e.stack}</span>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
