import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { AccentPicker } from "@/components/accent-picker";
import { siteConfig } from "@/site.config";
import { withoutEmptyCollections } from "@/lib/content";

export function SiteHeader() {
  const { navCta, theme, name, initials } = siteConfig;
  const nav = withoutEmptyCollections(siteConfig.nav);
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label={`${name} home`}>
          <span className="brand-mark">{initials}<span>.</span></span>
          <span className="brand-name">{name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="nav-actions">
          {theme.allowVisitorAccent && <AccentPicker />}
          {theme.showModeToggle && <ThemeToggle />}
          <Link href={navCta.href} className="nav-contact">{navCta.label} <ArrowUpRight size={14} /></Link>
        </div>
      </div>
      <div className="mobile-nav container" aria-label="Mobile navigation">
        {nav.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
      </div>
    </header>
  );
}
