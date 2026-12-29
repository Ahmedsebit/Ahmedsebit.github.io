import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { formatDate, getPublishedEntries } from "@/lib/content";
import { siteConfig } from "@/site.config";

/** Homepage journal/writing list: shows real published entries, or placeholder topics when none exist. */
export function EntriesSection({ kicker, collection }: { kicker: string; collection: "journal" | "writing" }) {
  const c = siteConfig.home[collection];
  const entries = getPublishedEntries(collection).slice(0, c.limit);
  const j = siteConfig.home.journal;
  const placeholders = collection === "journal" && j.showPlaceholderTopics ? j.placeholderTopics : [];
  if (entries.length === 0 && placeholders.length === 0) return null;

  return (
    <section className="section container journal-section">
      <SectionHeading kicker={kicker} title={c.title} description={c.description} href={`/${collection}`} linkLabel={c.linkLabel} />
      <div className="journal-list">
        {entries.length > 0
          ? entries.map((e, i) => (
              <Link href={`/${collection}/${e.slug}`} className="journal-row" key={e.slug}>
                <span className="journal-number mono">{String(i + 1).padStart(2, "0")}</span>
                <div className="journal-main"><span className="eyebrow">{e.category} · {e.type}</span><h3>{e.title}</h3><p>{e.description}</p></div>
                <span className="journal-date">{formatDate(e.date)}{siteConfig.content.showReadingTime && <><br />{e.readingMinutes} min read</>}</span>
                <ArrowUpRight className="journal-arrow" size={18} />
              </Link>
            ))
          : placeholders.map((p, i) => (
              <Link href={`/${collection}`} className="journal-row" key={p.title}>
                <span className="journal-number mono">{String(i + 1).padStart(2, "0")}</span>
                <div className="journal-main"><span className="eyebrow">{p.category} · {p.type}</span><h3>{p.title}</h3><p>{p.summary}</p></div>
                <span className="journal-date">{p.label}</span><ArrowUpRight className="journal-arrow" size={18} />
              </Link>
            ))}
      </div>
      {entries.length === 0 && <p className="editorial-note">Journal topics shown here are editorial starting points. Individual entries will be published as research notes and experiments are written and reviewed.</p>}
    </section>
  );
}
