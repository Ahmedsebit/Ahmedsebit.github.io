import type { NextConfig } from "next";

/* Static export for GitHub Pages: `next build` writes plain HTML/CSS/JS to ./out.
   The site must be served from a domain root (ahmedsebit.com or <user>.github.io), not a sub-path:
   MDX and plain <a> links are root-relative.
   trailingSlash makes every page <route>/index.html, which GitHub Pages serves at /<route>/. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  /* Lets a verification build run alongside `next dev` without sharing .next:
     NEXT_DIST_DIR=.next-check npx next build  (the exported site then lands in .next-check/, not out/) */
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
};

export default nextConfig;
