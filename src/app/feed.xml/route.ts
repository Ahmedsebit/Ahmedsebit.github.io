import { getPublishedEntries } from "@/lib/content";
import { siteConfig } from "@/site.config";

/* RSS feed of journal posts and research notes (newest first), served at /feed.xml.
   Used by the GitHub profile README's "Latest writing" workflow and by feed readers. */
export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const base = siteConfig.url;
  const entries = [...getPublishedEntries("journal"), ...getPublishedEntries("research")]
    .sort((a, b) =>
      b.date.localeCompare(a.date) ||
      // Same day: journal posts before research notes, then alphabetical.
      (a.collection === b.collection ? 0 : a.collection === "journal" ? -1 : 1) ||
      a.title.localeCompare(b.title));
  const items = entries.map((e) => {
    const url = `${base}/${e.collection}/${e.slug}/`;
    const date = new Date(e.date);
    return `    <item>
      <title>${esc(e.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(e.description)}</description>
      <category>${esc(e.collection === "journal" ? "Journal" : "Research note")}</category>${Number.isNaN(date.getTime()) ? "" : `
      <pubDate>${date.toUTCString()}</pubDate>`}
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(siteConfig.name)}: writing</title>
    <link>${base}/</link>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${esc("Journal posts and research notes on LLM evaluation, retrieval, personalised AI and AI safety.")}</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
