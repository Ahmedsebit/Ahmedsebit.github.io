import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";

/* Rendered once at build time (required for the static export). */
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteConfig.url}/sitemap.xml` }; }
