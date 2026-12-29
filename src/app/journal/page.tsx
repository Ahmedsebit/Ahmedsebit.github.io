import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { getPublishedEntries, getTags } from "@/lib/content";
import { EntryList, TagFilter } from "@/components/entry-list";
/* Hidden from search engines while there's nothing published; indexable again once a post exists. */
export function generateMetadata(): Metadata {
  const empty = getPublishedEntries("journal").length === 0;
  return { title: "Research Journal", ...(empty ? { robots: { index: false, follow: true } } : {}) };
}

export default function JournalPage() {
  const entries = getPublishedEntries("journal");
  return <div className="container content-page">
    <span className="eyebrow">FIELD NOTES / RESEARCH JOURNAL</span>
    <h1>Thinking in<br /><em>public.</em></h1>
    <p className="page-lede">A working notebook for research questions, experiments, paper reviews, and engineering observations. Some entries will be exploratory; others will develop into formal writing.</p>
    <TagFilter collection="journal" tags={getTags("journal")} />
    {entries.length > 0 ? <EntryList entries={entries} /> : <div className="empty-state">
      <span className="eyebrow">THE NOTEBOOK IS OPEN</span>
      <h2>The next useful question starts here.</h2>
      <p>Research notes and experiments will appear here when they are ready to share.</p>
    </div>}
    <div className="journal-guidance"><BookOpen /><div><b>About this journal</b><p>Entries are written in MDX and versioned with the website source. Drafts and unfinished notes remain private until explicitly published.</p></div></div>
  </div>;
}
