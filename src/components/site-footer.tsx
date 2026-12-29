import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { getSocialLinks } from "@/components/social-links";
import { withoutEmptyCollections } from "@/lib/content";

export function SiteFooter() {
  const { footer, name, initials } = siteConfig;
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <div className="brand-mark footer-mark">{initials}<span>.</span></div>
          <p className="footer-statement">{footer.statement.map((line, i) => <span key={i}>{line}{i < footer.statement.length - 1 && <br />}</span>)}</p>
        </div>
        <div className="footer-links">
          <div><span className="eyebrow">EXPLORE</span>{withoutEmptyCollections(footer.explore).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</div>
          <div><span className="eyebrow">CONNECT</span>
            {getSocialLinks().map((l) => (
              <a key={l.key} href={l.href} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}><l.icon size={14} /> {l.label} <ArrowUpRight size={12} /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {name}</span><span>{footer.note}</span><Link href={siteConfig.navCta.href}>Get in touch ↗</Link></div>
    </footer>
  );
}
