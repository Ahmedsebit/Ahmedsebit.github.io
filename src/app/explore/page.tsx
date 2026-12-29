import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { Sections } from "@/components/home/sections";
import { AudienceBar } from "@/components/audience/audience-bar";

export const metadata: Metadata = { title: "Explore", description: siteConfig.description };

/* The full homepage. Sections, order and visibility: src/site.config.ts → home.sections */
export default function ExplorePage() {
  return <><AudienceBar current="explore" /><Sections sections={siteConfig.home.sections} /></>;
}
