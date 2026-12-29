import { ArrowDown } from "lucide-react";
import { siteConfig, type HeroContent } from "@/site.config";
import { CtaLink } from "@/components/cta-link";
import { HeroPanelCard } from "@/components/home/hero-panel";

/** `content` overrides the kicker, headline, lede and buttons (used by audience pages). */
export function HeroSection({ content }: { content?: HeroContent }) {
  const h = { ...siteConfig.home.hero, ...content };
  return (
    <section className="hero">
      <div className="container hero-inner" style={h.panel || h.art.show ? undefined : { gridTemplateColumns: "1fr" }}>
        <div className="hero-copy">
          <div className="eyebrow hero-kicker">{h.showStatusDot && <span className="status-dot" />} {h.kicker}</div>
          <h1>{h.headline[0]}<br /><em>{h.headline[1]}</em></h1>
          <p className="hero-lede">{h.lede}</p>
          <div className="hero-actions">
            <CtaLink className="button button-dark" cta={h.primaryCta} />
            {h.secondaryCta && <CtaLink className="button button-quiet" cta={h.secondaryCta} />}
          </div>
          {!h.panel && <div className="hero-meta"><span>{h.metaLeft}</span><span>{h.metaRight} <ArrowDown size={13} /></span></div>}
        </div>
        {h.panel ? <HeroPanelCard panel={h.panel} /> : h.art.show && (
          <div className={`hero-art${h.art.animate ? " is-animated" : ""}`} aria-label="Abstract network illustration">
            {h.art.labelTop && <div className="art-label art-label-top">{h.art.labelTop}</div>}
            <div className="art-ring ring-a" /><div className="art-ring ring-b" /><div className="art-ring ring-c" />
            <div className="art-cross cross-a" /><div className="art-cross cross-b" />
            <div className="art-core"><span>{siteConfig.initials}</span>{h.art.coreCaption && <small>{h.art.coreCaption}</small>}</div>
            <div className="art-point point-a" /><div className="art-point point-b" /><div className="art-point point-c" />
            {h.art.labelBottom && <div className="art-label art-label-bottom">{h.art.labelBottom}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
