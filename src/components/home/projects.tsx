import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { projectHref, siteConfig, type Project } from "@/site.config";

export function ProjectsSection({ kicker, slugs, title, description }: { kicker: string; slugs?: string[]; title?: string; description?: string }) {
  const c = siteConfig.home.projects;
  const projects = slugs
    ? slugs.map((slug) => siteConfig.projects.find((p) => p.slug === slug)).filter((p): p is Project => !!p)
    : siteConfig.projects.filter((p) => p.featured);
  return (
    <section className="section container" id="work">
      <SectionHeading kicker={kicker} title={title ?? c.title} description={description ?? c.description} href="/engineering" linkLabel={c.linkLabel} />
      <div className={`project-grid${projects.length === 3 ? " is-three" : ""}`}>
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} number={String(i + 1).padStart(2, "0")} category={p.category} title={p.title} description={p.description} stack={p.stack} href={projectHref(p)} tone={p.tone} highlight={p.highlight} />
        ))}
      </div>
    </section>
  );
}
