import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { siteConfig } from "@/site.config";
import { WelcomeBack } from "@/components/audience/remember-audience";

/* "Who are you?" gate. Audiences live in src/site.config.ts → audiences; the full homepage is at /explore. */
export default function HomePage() {
  const g = siteConfig.gate;
  const cards = [
    ...siteConfig.audiences.map((a) => ({ id: a.id, href: `/for/${a.id}`, icon: a.icon, label: a.label, who: a.who, shows: a.shows })),
    { id: "explore", href: "/explore", icon: Compass, ...g.explore },
  ];
  const labels = Object.fromEntries(cards.map((c) => [c.id, c.label]));

  return (
    <section className="gate">
      <div className="container gate-inner">
        <div className="eyebrow">{siteConfig.home.hero.showStatusDot && <span className="status-dot" />} {g.kicker}</div>
        <h1>{g.headline[0]}<br /><em>{g.headline[1]}</em></h1>
        <p className="hero-lede">{g.lede}</p>
        <ul className="gate-proof">{g.proof.map((p) => <li key={p}>{p}</li>)}</ul>
        <WelcomeBack labels={labels} />
        <div className="gate-grid">
          {cards.map((c, i) => (
            <Link key={c.id} href={c.href} className="gate-card">
              <div className="gate-card-top">
                <span className="research-icon"><c.icon /></span>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <small className="eyebrow">{c.who}</small>
                <h2>{c.label}</h2>
                <p>{c.shows}</p>
              </div>
              <span className="gate-card-go">View site <ArrowUpRight size={15} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
