import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { projectHref, siteConfig } from "@/site.config";
export const metadata: Metadata = { title: "Engineering Portfolio" };
export default function EngineeringPage() {
  const projects = siteConfig.projects.filter((p) => p.showOnEngineering);
  return <div className="container content-page"><span className="eyebrow">PORTFOLIO / ENGINEERING</span><h1>Selected work &<br /><em>engineering practice.</em></h1><p className="page-lede">Production GenAI at Microsoft, evaluation and retrieval systems, and products I have founded.</p><div className="project-grid">{projects.map((p, i) => <ProjectCard key={p.slug} number={String(i + 1).padStart(2, "0")} category={p.category} title={p.title} description={p.description} stack={p.stack} href={projectHref(p)} tone={p.tone} highlight={p.highlight} />)}</div>{projects.some((p) => p.detail?.inProgress) && <p className="editorial-note">Some case studies are still being written up.</p>}</div>;
}
