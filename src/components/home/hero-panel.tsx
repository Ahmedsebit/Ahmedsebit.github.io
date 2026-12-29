import { CtaLink } from "@/components/cta-link";
import type { HeroPanel } from "@/site.config";

/** Stats card beside the hero headline. */
export function HeroPanelCard({ panel }: { panel: HeroPanel }) {
  return (
    <aside className="hero-panel" aria-label={panel.kicker}>
      <span className="eyebrow">{panel.kicker}</span>
      <dl>
        {panel.stats.map((s) => (
          <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
        ))}
      </dl>
      {panel.link && <CtaLink className="text-link" cta={panel.link} />}
    </aside>
  );
}
