import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Collection, ContentEntry } from "@/lib/content";
import { formatDate } from "@/lib/content";
import { siteConfig } from "@/site.config";

export function EntryList({ entries }: { entries: ContentEntry[] }) {
  return (
    <div className="journal-list journal-page-list">
      {entries.map((entry, i) => (
        <Link className="journal-row" href={`/${entry.collection}/${entry.slug}`} key={entry.slug}>
          <span className="journal-number mono">{String(i + 1).padStart(2, "0")}</span>
          <div className="journal-main">
            <span className="eyebrow">{entry.category} · {entry.type}</span>
            <h3>{entry.title}</h3>
            <p>{entry.description}</p>
            <span className="entry-meta-inline">
              <span>{formatDate(entry.date)}</span>
              {siteConfig.content.showReadingTime && <span>{entry.readingMinutes} min read</span>}
              {entry.featured && <span>★ Featured</span>}
            </span>
          </div>
          <ArrowUpRight className="journal-arrow" size={18} />
        </Link>
      ))}
    </div>
  );
}

export function TagFilter({ collection, tags, active }: { collection: Collection; tags: { tag: string; slug: string; count: number }[]; active?: string }) {
  if (tags.length === 0) return null;
  return (
    <nav className="tag-list" aria-label="Filter by tag">
      <Link className="tag-chip" href={`/${collection}`} aria-current={!active ? "page" : undefined}>All</Link>
      {tags.map((t) => (
        <Link key={t.slug} className="tag-chip" href={`/${collection}/tags/${t.slug}`} aria-current={active === t.slug ? "page" : undefined}>
          #{t.tag} <small>{t.count}</small>
        </Link>
      ))}
    </nav>
  );
}
