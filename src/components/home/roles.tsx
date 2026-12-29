import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/section-heading";

/** One card per role, each backed by evidence and a link to the proof. */
export function RolesSection({ kicker }: { kicker: string }) {
  return (
    <section className="section container">
      <SectionHeading kicker={kicker} title="Four roles, one track record." description="The roles I'm hired for, and the evidence for each." />
      <div className="roles-grid">
        {siteConfig.roles.map((r) => (
          <Link key={r.title} href={r.href} className="role-card">
            <h3>{r.title}</h3>
            <p>{r.summary}</p>
            <ul>{r.evidence.map((e) => <li key={e}>{e}</li>)}</ul>
            <span className="gate-card-go">{r.linkLabel} <ArrowUpRight size={15} /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
