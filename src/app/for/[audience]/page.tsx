import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/site.config";
import { Sections } from "@/components/home/sections";
import { AudienceBar } from "@/components/audience/audience-bar";

/* Audience views. Content and section order: src/site.config.ts → audiences */
const getAudience = (id: string) => siteConfig.audiences.find((a) => a.id === id);

export const dynamicParams = false;
export function generateStaticParams() { return siteConfig.audiences.map((a) => ({ audience: a.id })); }

export async function generateMetadata({ params }: { params: Promise<{ audience: string }> }): Promise<Metadata> {
  const a = getAudience((await params).audience);
  return a ? { title: `For ${a.who.toLowerCase()}`, description: a.hero.lede } : {};
}

export default async function AudiencePage({ params }: { params: Promise<{ audience: string }> }) {
  const a = getAudience((await params).audience);
  if (!a) notFound();
  return <><AudienceBar current={a.id} /><Sections sections={a.sections} hero={a.hero} contact={a.contact} /></>;
}
