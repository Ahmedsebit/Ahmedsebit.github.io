import type { MetadataRoute } from "next";
import { projectHref, siteConfig } from "@/site.config";
import { getPublishedEntries, getTags, withoutEmptyCollections } from "@/lib/content";

/* Rendered once at build time (required for the static export). */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticPaths = ["", "/explore", ...siteConfig.audiences.map((a) => `/for/${a.id}`), "/about", "/engineering", "/research", "/research/gates-before-results", "/research/synthetic-benchmark-audit", "/research/paraphrase-twins", "/journal", "/writing", "/contact"];
  const projectPaths = siteConfig.projects.filter((p) => p.detail || p.href).map(projectHref);
  const researchPaths = getPublishedEntries("research").map((e) => `/research/${e.slug}`);
  const entryPaths = (["journal", "writing"] as const).flatMap((c) => [
    ...getPublishedEntries(c).map((e) => `/${c}/${e.slug}`),
    ...getTags(c).map((t) => `/${c}/tags/${t.slug}`),
  ]);
  const visibleStatic = withoutEmptyCollections(staticPaths.map((href) => ({ href }))).map((l) => l.href);
  const paths = [...new Set([...visibleStatic, ...projectPaths, ...researchPaths, ...entryPaths])];
  return paths.map((path) => ({ url: `${base}${path}/`, lastModified: new Date(), changeFrequency: path === "" ? "weekly" : "monthly", priority: path === "" ? 1 : 0.7 }));
}
