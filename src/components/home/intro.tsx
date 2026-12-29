import { siteConfig } from "@/site.config";

export function IntroSection() {
  const c = siteConfig.home.intro;
  return (
    <section className="intro-strip">
      <div className="container intro-grid">
        <span className="eyebrow">{c.kicker}</span>
        <p>{c.text}</p>
        <span className="intro-index mono">{c.index}</span>
      </div>
    </section>
  );
}
