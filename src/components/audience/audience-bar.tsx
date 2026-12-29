import Link from "next/link";
import { siteConfig } from "@/site.config";
import { RememberAudience } from "@/components/audience/remember-audience";

/** Strip under the header showing the current view, with links to switch. `current` is an audience id or "explore". */
export function AudienceBar({ current }: { current: string }) {
  const views = [
    ...siteConfig.audiences.map((a) => ({ id: a.id, label: a.label, href: `/for/${a.id}` })),
    { id: "explore", label: "Everything", href: "/explore" },
  ];
  return (
    <div className="audience-bar">
      <RememberAudience id={current} />
      <div className="container audience-bar-inner">
        <span className="eyebrow">Viewing as</span>
        <nav aria-label="Switch view">
          {views.map((v) => (
            <Link key={v.id} href={v.href} aria-current={v.id === current ? "page" : undefined}>{v.label}</Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
