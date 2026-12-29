# ahmedsebit.com

Personal site for Ahmed Yusuf Sebit: Senior Applied Researcher, GenAI Engineer, AI Engineer and Backend Engineer.

The homepage asks **"Who's visiting?"** and sends each visitor to a view built for them:

| Route | For | Shows first |
| --- | --- | --- |
| `/for/recruiter` | Recruiters & hiring managers | Roles, at-a-glance facts, experience, selected work, skills, patents & publications |
| `/for/researcher` | Researchers & collaborators | Research areas, publications, research projects |
| `/for/engineer` | Engineers | Architecture, systems, skills, experience |
| `/explore` | Everyone else | The full homepage |

Link a specific view directly (e.g. `ahmedsebit.com/for/recruiter` from a CV or LinkedIn) to skip the gate.

## Stack
- Next.js App Router + TypeScript, statically generated
- Tailwind CSS v4 + a CSS-first design system in `src/app/globals.css`
- next-themes: navy (dark) by default, light theme via the header toggle
- MDX via next-mdx-remote for research posts and journal/writing
- Static Open Graph image (`public/og-image.png`) and `Person` JSON-LD (`src/app/layout.tsx`)

Node.js 20.9 or later.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
```

## Production build
The site is a **static export** (`output: "export"` in `next.config.ts`): `npm run build` writes plain HTML/CSS/JS to `out/`, which any static host can serve.

```bash
npm run build
npx serve out        # or: cd out && python3 -m http.server
```

To check a build **while `npm run dev` is running**, build into a separate folder so the two don't overwrite each other's `.next` (the export then lands in `.next-check/`):

```bash
NEXT_DIST_DIR=.next-check npx next build
```

## Before launch
1. **CV:** put the PDF at `public/documents/cv.pdf` and set `cvUrl` in `src/site.config.ts`. The recruiter view's main button and contact section switch to "Download CV".
2. **Email:** the public contact address is `email` in the config (currently ahmedamedy@gmail.com).
3. **Paper links:** add an `href` to each item in `publications`, and a Google Scholar URL in `social.scholar`.
4. **Job titles:** keep the positioning on the site consistent with LinkedIn.
5. **Deploy:** see below, then verify DNS and test a link preview (LinkedIn Post Inspector, Slack).

## Deployment (GitHub Pages)
`.github/workflows/deploy.yml` lints, builds and publishes `out/` to GitHub Pages on every push to `main`.

1. Push the repo to GitHub. On the free plan, GitHub Pages needs a **public** repository.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. The site must be served from a domain **root**, not a sub-path, because links are root-relative:
   - **Custom domain:** Settings → Pages → Custom domain → `ahmedsebit.com`, then at your DNS provider add `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` for `www` → `<username>.github.io`. Tick **Enforce HTTPS** once the certificate is issued.
   - **Or** name the repo `<username>.github.io` to serve it at that address.
4. The `CNAME` file isn't needed: with an Actions deployment, the custom domain is set in the repo settings.

Static-export notes: the link-preview image is a static `public/og-image.png` (re-export it if your roles change); `public/.nojekyll` keeps GitHub from running Jekyll; empty Journal/Writing routes emit a placeholder 404 page because a static export can't have a dynamic route with no pages.

## Content
- **Accuracy:** keep public descriptions accurate, and distinguish completed work from proposed research. Don't publish details of patent applications whose filing isn't complete.
- **Research posts:** `content/research/<area-id>.mdx`. The file name must match a `researchAreas[].id` in the config. Published posts are linked from the research page and homepage research band, and render at `/research/<id>`.
- **Journal / writing:** `content/journal/` and `content/writing/`. While a collection has no published entries, its nav and footer links are hidden, it's left out of the sitemap, and its page is `noindex`. All of that reverses automatically on the first published post.
- **Frontmatter:** `status: published` makes an entry public; `draft` or `in-progress` keeps it private.
- **Hand-written case studies:** `src/app/engineering/cost-efficient-judge/page.tsx` and `src/app/research/personal-search-lab/page.tsx`. Every figure on them comes from the cited paper or the lab's evidence run; keep them in sync.

## Customising the site

Almost everything is controlled from **`src/site.config.ts`**:

| What | Where in the config |
| --- | --- |
| Name, email, GitHub/LinkedIn/X/Scholar, CV link | `name`, `email`, `social`, `cvUrl` (empty values are hidden) |
| "Who's visiting?" page | `gate` |
| Audience views: hero, stats panel, sections, contact | `audiences` |
| Recruiter facts, roles, experience, skills | `profile`, `roles`, `experience`, `skills` |
| Patents and publications | `patents`, `publications` |
| Projects and their card headline figure | `projects` (`highlight`, `featured`, `showOnEngineering`) |
| Research areas | `researchAreas` |
| Theme: default mode, accent, toggles | `theme` |
| Header nav + footer | `nav`, `navCta`, `footer` |
| Full homepage (`/explore`) sections and text | `home` |
| Reading time, table of contents, code theme | `content` |

- **Colours** (navy palette, accent presets) live in `src/app/globals.css`.
- **Fonts** are set in `src/app/layout.tsx` (any `next/font/google` font).
- **MDX features** (callouts, figures, highlighted code, tables) are demonstrated in `content/journal/mdx-features-guide.mdx` (kept as a draft).
