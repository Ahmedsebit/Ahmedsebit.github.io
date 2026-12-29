import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEntry, getPublishedSlugs, paramsOrPlaceholder } from "@/lib/content";
import { EntryArticle } from "@/components/entry-article";

export const dynamicParams = false;
export function generateStaticParams() { return paramsOrPlaceholder("slug", getPublishedSlugs("writing")); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry("writing", slug);
  return entry ? { title: entry.title, description: entry.description } : { title: "Article" };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry("writing", slug);
  if (!entry) notFound();
  return <EntryArticle entry={entry} backHref="/writing" backLabel="Writing" />;
}
