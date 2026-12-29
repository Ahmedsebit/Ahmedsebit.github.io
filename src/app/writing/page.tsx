import type { Metadata } from "next";
import { getPublishedEntries, getTags } from "@/lib/content";
import { EntryList, TagFilter } from "@/components/entry-list";
/* Hidden from search engines while there's nothing published; indexable again once a post exists. */
export function generateMetadata(): Metadata {
  const empty = getPublishedEntries("writing").length === 0;
  return { title: "Writing", ...(empty ? { robots: { index: false, follow: true } } : {}) };
}
export default function WritingPage() {
  const entries = getPublishedEntries("writing");
  return <div className="container content-page"><span className="eyebrow">WRITING / ARTICLES & EXPLAINERS</span><h1>Ideas, explained<br /><em>with care.</em></h1><p className="page-lede">Long-form technical writing, tutorials, and considered perspectives on engineering and applied AI.</p>
    <TagFilter collection="writing" tags={getTags("writing")} />
    {entries.length > 0 ? <EntryList entries={entries} /> : <div className="empty-state"><span className="eyebrow">THE EDITORIAL DESK</span><h2>Good writing takes thinking.</h2><p>Articles will appear here as they are developed. In the meantime, the research journal is the place for shorter observations and work in progress.</p></div>}
  </div>;
}
