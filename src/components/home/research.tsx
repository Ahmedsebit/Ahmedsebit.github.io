import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { researchPostHref } from "@/lib/content";

export function ResearchSection({ kicker }: { kicker: string }) {
  const c = siteConfig.home.research;
  return (
    <section className="research-band">
      <div className="container research-layout">
        <div className="research-copy">
          <span className="eyebrow">{kicker}</span>
          <h2>{c.headline[0]}<br /><em>{c.headline[1]}</em></h2>
          <p>{c.text}</p>
          <Link className="button button-light" href="/research">Explore research <ArrowUpRight size={16} /></Link>
        </div>
        <div className="research-list">
          {siteConfig.researchAreas.map((a) => (
            <Link key={a.id} href={researchPostHref(a.id) ?? `/research#${a.id}`} className="research-item">
              <span className="research-icon"><a.icon /></span><span><b>{a.title}</b><small>{a.short}</small></span><ArrowUpRight />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
