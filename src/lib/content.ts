import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { siteConfig } from "@/site.config";

const contentRoot = path.join(process.cwd(), "content");

export type Collection = "journal" | "writing" | "research";

export type Heading = { depth: 2 | 3; text: string; id: string };

export type ContentEntry = {
  slug: string;
  collection: Collection;
  title: string;
  description: string;
  date: string;
  category: string;
  type: string;
  status: "draft" | "in-progress" | "published" | "archived";
  tags: string[];
  featured: boolean;
  /** Optional cover image path, e.g. /images/cover.png */
  cover?: string;
  /** Frontmatter `toc: false` hides the table of contents for one entry. */
  toc: boolean;
  readingMinutes: number;
  headings: Heading[];
  content: string;
};

function stripCode(markdown: string) {
  return markdown.replace(/```[\s\S]*?```/g, "").replace(/~~~[\s\S]*?~~~/g, "");
}

function readingMinutes(markdown: string) {
  const words = stripCode(markdown).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / siteConfig.content.wordsPerMinute));
}

/** Mirrors rehype-slug so TOC links match heading ids. */
function extractHeadings(markdown: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  for (const line of stripCode(markdown).split("\n")) {
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/[*_`]/g, "").replace(/\[(.*?)\]\(.*?\)/g, "$1");
    headings.push({ depth: m[1].length as 2 | 3, text, id: slugger.slug(text) });
  }
  return headings;
}

function readCollection(collection: Collection): ContentEntry[] {
  const directory = path.join(contentRoot, collection);
  if (!fs.existsSync(directory)) return [];

  return fs.readdirSync(directory)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const source = fs.readFileSync(path.join(directory, file), "utf8");
      const { data, content } = matter(source);
      return {
        slug,
        collection,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        date: String(data.date ?? ""),
        category: String(data.category ?? "General"),
        type: String(data.type ?? "article"),
        status: (data.status ?? "draft") as ContentEntry["status"],
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        featured: Boolean(data.featured),
        cover: data.cover ? String(data.cover) : undefined,
        toc: data.toc !== false,
        readingMinutes: readingMinutes(content),
        headings: extractHeadings(content),
        content,
      };
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.date.localeCompare(a.date);
    });
}

export function getPublishedEntries(collection: Collection) {
  return readCollection(collection).filter((entry) => entry.status === "published");
}

export function getEntry(collection: Collection, slug: string) {
  return readCollection(collection).find((entry) => entry.slug === slug && entry.status === "published");
}

export function getPublishedSlugs(collection: Collection) {
  return getPublishedEntries(collection).map((entry) => ({ slug: entry.slug }));
}

export function tagSlug(tag: string) {
  return tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Tags across published entries with counts, most used first. */
export function getTags(collection: Collection) {
  const counts = new Map<string, { tag: string; slug: string; count: number }>();
  for (const entry of getPublishedEntries(collection)) {
    for (const tag of entry.tags) {
      const slug = tagSlug(tag);
      const existing = counts.get(slug);
      if (existing) existing.count++;
      else counts.set(slug, { tag, slug, count: 1 });
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getEntriesByTag(collection: Collection, slug: string) {
  return getPublishedEntries(collection).filter((e) => e.tags.some((t) => tagSlug(t) === slug));
}

export function formatDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** Drops links to /journal or /writing while that collection has no published entries. */
export function withoutEmptyCollections<T extends { href: string }>(links: T[]): T[] {
  return links.filter((l) => {
    const m = /^\/(journal|writing)\/?$/.exec(l.href);
    return !m || getPublishedEntries(m[1] as Collection).length > 0;
  });
}

/** Link to a research-area post (content/research/<id>.mdx) if one is published. */
export function researchPostHref(id: string): string | undefined {
  return getEntry("research", id) ? `/research/${id}` : undefined;
}

/**
 * Static export (GitHub Pages) can't build a dynamic route with zero pages. When a collection is
 * empty, emit one placeholder param; the page calls notFound() for it, so it renders as a 404.
 * It's never linked or listed in the sitemap.
 */
export const EMPTY_PARAM = "_none";
export function paramsOrPlaceholder<K extends string>(key: K, params: Record<K, string>[]): Record<K, string>[] {
  return params.length > 0 ? params : [{ [key]: EMPTY_PARAM } as Record<K, string>];
}
