import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function AboutSection({ kicker }: { kicker: string }) {
  const c = siteConfig.home.about;
  return (
    <section className="about-band">
      <div className="container about-layout">
        <div><span className="eyebrow">{kicker}</span><h2>{c.headline[0]}<br /><em>{c.headline[1]}</em></h2></div>
        <div className="about-copy">
          {c.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          <Link className="text-link" href="/about">{c.linkLabel} <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </section>
  );
}
