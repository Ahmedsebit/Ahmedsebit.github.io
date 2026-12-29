import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ProjectCard({ number, category, title, description, stack, href, tone = "blue", highlight }: {
  number: string; category: string; title: string; description: string; stack: string; href: string;
  tone?: "blue" | "green" | "sand" | "violet"; highlight?: { value: string; label: string };
}) {
  return (
    <Link href={href} className={`project-card tone-${tone}`}>
      <div className="project-card-top"><span className="mono">{number} / {category}</span><span className="round-arrow"><ArrowUpRight size={17} /></span></div>
      {highlight && (
        <div className="project-highlight">
          <b>{highlight.value}</b>
          <span>{highlight.label}</span>
        </div>
      )}
      <div className="project-card-copy"><h3>{title}</h3><p>{description}</p><span className="project-stack">{stack}</span></div>
    </Link>
  );
}
