import type { Metadata } from "next";
import { getTags, paramsOrPlaceholder } from "@/lib/content";
import { TagPage } from "@/components/tag-page";

export const dynamicParams = false;
export function generateStaticParams() { return paramsOrPlaceholder("tag", getTags("journal").map((t) => ({ tag: t.slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const { tag } = await params;
  return { title: `#${getTags("journal").find((t) => t.slug === tag)?.tag ?? tag}` };
}
export default async function Page({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  return <TagPage collection="journal" tag={tag} />;
}
