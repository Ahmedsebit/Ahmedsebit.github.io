import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEntry, getPublishedSlugs } from "@/lib/content";
import { EntryArticle } from "@/components/entry-article";

/* Research-area posts: content/research/<slug>.mdx. Static routes in this folder (e.g. personal-search-lab) take precedence. */
export const dynamicParams = false;
export function generateStaticParams() { return getPublishedSlugs("research"); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const entry = getEntry("research", (await params).slug);
  return entry ? { title: entry.title, description: entry.description } : { title: "Research" };
}

export default async function ResearchPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getEntry("research", (await params).slug);
  if (!entry) notFound();
  return <EntryArticle entry={entry} backHref="/research" backLabel="Research" />;
}
