import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { Callout } from "@/components/mdx/callout";
import { Figure } from "@/components/mdx/figure";
import { siteConfig } from "@/site.config";

/** Components usable inside any .mdx file without importing them. Add your own here. */
const components = { Callout, Figure };

export function MdxContent({ source }: { source: string }) {
  return (
    <div className="prose-content">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["heading-anchor"] } }],
              [rehypePrettyCode, { theme: siteConfig.content.codeTheme, keepBackground: true }],
            ],
          },
        }}
      />
    </div>
  );
}
