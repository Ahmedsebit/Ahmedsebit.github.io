import Link from "next/link";
import type { ContentEntry } from "@/lib/content";
import { formatDate, tagSlug } from "@/lib/content";
import { MdxContent } from "@/components/mdx-content";
import { TableOfContents } from "@/components/table-of-contents";
import { siteConfig } from "@/site.config";

/** Shared detail layout for journal entries and articles. */
export function EntryArticle({ entry, backHref, backLabel }: { entry: ContentEntry; backHref: string; backLabel: string }) {
  const { tocMinHeadings, showReadingTime } = siteConfig.content;
  const showToc = entry.toc && tocMinHeadings > 0 && entry.headings.length >= tocMinHeadings;
  return (
    <article className="container content-page detail-page" style={showToc ? { maxWidth: 1060 } : undefined}>
      <Link href={backHref} className="back-link">← {backLabel}</Link>
      <span className="eyebrow">{entry.category} / {entry.type}</span>
      <h1>{entry.title}</h1>
      <p className="page-lede">{entry.description}</p>
      <div className="article-meta">
        <span>{formatDate(entry.date)}</span>
        {showReadingTime && <span>{entry.readingMinutes} min read</span>}
        {entry.tags.map((t) => <Link key={t} href={`/${entry.collection}/tags/${tagSlug(t)}`}>#{t}</Link>)}
      </div>
      {entry.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={entry.cover} alt="" style={{ width: "100%", marginTop: 35, border: "1px solid var(--line)" }} />
      )}
      {showToc ? (
        <div className="article-layout">
          <MdxContent source={entry.content} />
          <TableOfContents headings={entry.headings} />
        </div>
      ) : <MdxContent source={entry.content} />}
    </article>
  );
}
