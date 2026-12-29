import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntriesByTag, getTags, type Collection } from "@/lib/content";
import { EntryList, TagFilter } from "@/components/entry-list";

export function TagPage({ collection, tag }: { collection: Collection; tag: string }) {
  const tags = getTags(collection);
  const current = tags.find((t) => t.slug === tag);
  if (!current) notFound();
  const label = collection === "journal" ? "Research journal" : "Writing";
  return <div className="container content-page">
    <Link href={`/${collection}`} className="back-link">← {label}</Link>
    <span className="eyebrow">{collection.toUpperCase()} / TAG</span>
    <h1>#{current.tag}</h1>
    <p className="page-lede">{current.count} {current.count === 1 ? "entry" : "entries"} tagged “{current.tag}”.</p>
    <TagFilter collection={collection} tags={tags} active={tag} />
    <EntryList entries={getEntriesByTag(collection, tag)} />
  </div>;
}
