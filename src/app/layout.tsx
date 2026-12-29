import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme-provider";
import { accentPresets, siteConfig } from "@/site.config";

/* Fonts: swap these for any Google font. --font-inter = body, --font-space = headings, --font-mono = labels/code. */
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s — ${siteConfig.name}` },
  description: siteConfig.description,
  alternates: { types: { "application/rss+xml": [{ url: "/feed.xml", title: `${siteConfig.name}: writing` }] } },
  /* Static PNG (public/og-image.png) so GitHub Pages serves it as image/png. */
  openGraph: { title: siteConfig.title, description: siteConfig.tagline, url: siteConfig.url, siteName: siteConfig.name, type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${siteConfig.name} — Senior Applied Researcher & GenAI Engineer` }] },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.tagline, images: ["/og-image.png"] },
};

/* Structured data so search engines understand who the site is about. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: siteConfig.url,
      jobTitle: "Senior Applied Researcher & GenAI Engineer",
      description: siteConfig.description,
      worksFor: { "@type": "Organization", name: "Microsoft" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "University of East London" },
        { "@type": "CollegeOrUniversity", name: "Jomo Kenyatta University of Agriculture and Technology" },
      ],
      address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
      knowsAbout: ["Generative AI", "LLM evaluation", "LLM-as-a-Judge", "Agent orchestration", "Retrieval-augmented generation", "Information retrieval", "AI safety", "Backend engineering"],
      sameAs: Object.values(siteConfig.social).filter(Boolean),
    },
    { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name: siteConfig.name, publisher: { "@id": `${siteConfig.url}/#person` } },
  ],
};

/* Applies a visitor's saved accent before first paint (no colour flash). */
const accentScript = `try{var a=localStorage.getItem("accent");if(a&&${JSON.stringify(accentPresets)}.indexOf(a)>-1)document.documentElement.dataset.accent=a}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-accent={siteConfig.theme.accent} suppressHydrationWarning>
      <head>
        {siteConfig.theme.allowVisitorAccent && <script dangerouslySetInnerHTML={{ __html: accentScript }} />}
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
