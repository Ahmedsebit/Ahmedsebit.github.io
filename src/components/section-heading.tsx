import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SectionHeading({ kicker, title, description, href, linkLabel }: {
  kicker: string; title: string; description?: string; href?: string; linkLabel?: string;
}) {
  return (
    <div className="section-heading">
      <div><span className="eyebrow">{kicker}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
      {href && <Link className="text-link" href={href}>{linkLabel ?? "Explore"} <ArrowUpRight size={15} /></Link>}
    </div>
  );
}
