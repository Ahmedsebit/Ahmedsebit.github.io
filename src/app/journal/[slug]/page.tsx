import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEntry, getPublishedSlugs, paramsOrPlaceholder } from "@/lib/content";
import { EntryArticle } from "@/components/entry-article";

export const dynamicParams = false;
export function generateStaticParams() { return paramsOrPlaceholder("slug", getPublishedSlugs("journal")); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry("journal", slug);
  return entry ? { title: entry.title, description: entry.description } : { title: "Journal entry" };
}

export default async function JournalEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry("journal", slug);
  if (!entry) notFound();
  return <EntryArticle entry={entry} backHref="/journal" backLabel="Research journal" />;
}
