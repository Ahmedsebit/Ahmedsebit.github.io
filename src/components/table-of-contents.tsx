import type { Heading } from "@/lib/content";

export function TableOfContents({ headings }: { headings: Heading[] }) {
  return (
    <nav className="toc" aria-label="Table of contents">
      <span className="eyebrow">ON THIS PAGE</span>
      <ol>
        {headings.map((h) => <li key={h.id} className={`depth-${h.depth}`}><a href={`#${h.id}`}>{h.text}</a></li>)}
      </ol>
    </nav>
  );
}
