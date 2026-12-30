import { siteConfig, type Publication } from "@/site.config";

const statusLabel: Record<Publication["status"], string> = { published: "Published", working: "Working paper", filed: "Application filed", manuscript: "Manuscript", pending: "In progress" };

function Item({ p }: { p: Publication }) {
  const external = p.href?.startsWith("http");
  const title = p.href ? <a href={p.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{p.title}</a> : p.title;
  return (
    <li className="pub-item">
      <span className={`status-label${p.status === "published" ? " is-published" : ""}`}>{statusLabel[p.status]}{p.year && ` · ${p.year}`}</span>
      <h3>{title}</h3>
      <p>{p.role} · {p.detail}</p>
    </li>
  );
}

/** Two lists, publications and patents. Used on the homepage views and the research page. */
export function PublicationsList() {
  const { publications, patents } = siteConfig;
  return (
    <div className="pub-columns">
      {publications.length > 0 && <div><span className="eyebrow">Publications</span><ul className="pub-list">{publications.map((p) => <Item key={p.title} p={p} />)}</ul></div>}
      {patents.length > 0 && <div><span className="eyebrow">Patents</span><ul className="pub-list">{patents.map((p) => <Item key={p.title} p={p} />)}</ul></div>}
    </div>
  );
}
