import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/site.config";

/* Project content lives in src/site.config.ts → projects[].detail */
const getProject = (slug: string) => siteConfig.projects.find((p) => p.slug === slug && p.detail);

export function generateStaticParams() { return siteConfig.projects.filter((p) => p.detail && !p.href).map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const p = getProject(slug); return { title: p?.title ?? "Project", description: p?.detail?.summary }; }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.detail) notFound();
  const d = project.detail;
  return <div className="container content-page detail-page"><Link href="/engineering" className="back-link">← Engineering portfolio</Link><span className="eyebrow">{d.category}</span><h1>{project.title}</h1><p className="page-lede">{d.summary}</p><div className="detail-meta"><div><small>ROLE</small><b>{d.role}</b></div><div><small>TECHNOLOGY / METHODS</small><b>{d.stack}</b></div></div>{d.sections.map((s) => <section className="detail-section" key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p>{s.link && <Link className="text-link" href={s.link.href}>{s.link.label} →</Link>}</section>)}{d.inProgress && <div className="detail-callout"><b>Case study in progress</b><p>This case study is still being written up. More technical detail will be added.</p></div>}</div>;
}
