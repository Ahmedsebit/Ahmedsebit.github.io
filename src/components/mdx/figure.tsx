/** <Figure src="/images/diagram.png" alt="Pipeline" caption="Figure 1 — Retrieval pipeline" /> */
export function Figure({ src, alt, caption, width }: { src: string; alt: string; caption?: string; width?: number | string }) {
  return (
    <figure className="mdx-figure" style={width ? { maxWidth: width } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
