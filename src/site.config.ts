/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — the one file to edit to customise the site.
 * ─────────────────────────────────────────────────────────────
 *  • Identity, contact details and social links
 *  • Theme: accent colour, default light/dark mode, visitor accent picker
 *  • Navigation
 *  • Homepage: which sections appear, in what order, and their text
 *  • Projects and research areas (shared by every page that lists them)
 *  • Journal/writing behaviour (reading time, table of contents)
 */

import type { LucideIcon } from "lucide-react";
import { BrainCircuit, Briefcase, FlaskConical, Search, ShieldCheck, Terminal, UserRound } from "lucide-react";

/* ── Theme ─────────────────────────────────────────────────── */

/** Accent presets defined in globals.css (`[data-accent="…"]`). Add your own there. */
export const accentPresets = ["ocean", "teal", "violet", "ember", "forest", "rose"] as const;
export type AccentPreset = (typeof accentPresets)[number];

export type ProjectTone = "blue" | "green" | "sand" | "violet";

export type Project = {
  slug: string;
  /** Where the card links. Defaults to /engineering/<slug>. */
  href?: string;
  category: string;
  title: string;
  description: string;
  stack: string;
  tone: ProjectTone;
  /** Show on the homepage "Selected work" grid. */
  featured: boolean;
  /** Show on the /engineering page. */
  showOnEngineering: boolean;
  /** Headline fact shown large on the project card, e.g. { value: "83%", label: "fidelity with real user edits" }. */
  highlight?: { value: string; label: string };
  /** Case-study detail page content (omit for projects without a detail page). */
  detail?: {
    category: string;
    summary: string;
    role: string;
    stack: string;
    sections: { heading: string; body: string; link?: { href: string; label: string } }[];
    /** Set to false once the case study is complete to hide the "in progress" notice. */
    inProgress: boolean;
  };
};

export type ResearchArea = {
  id: string;
  icon: LucideIcon;
  title: string;
  short: string;
  text: string;
};

/**
 * Homepage sections. Reorder this array to reorder the page;
 * set `enabled: false` to hide a section without deleting it.
 */
export type HomeSection =
  | { type: "hero"; enabled?: boolean }
  | { type: "intro"; enabled?: boolean }
  /** `slugs` picks and orders projects (defaults to `featured`); title/description/kicker override the defaults. */
  | { type: "projects"; enabled?: boolean; slugs?: string[]; kicker?: string; title?: string; description?: string }
  | { type: "research"; enabled?: boolean }
  | { type: "journal"; enabled?: boolean }
  | { type: "writing"; enabled?: boolean }
  | { type: "about"; enabled?: boolean }
  | { type: "contact"; enabled?: boolean }
  /** Quick facts from `profile` (target roles, location, education, links). */
  | { type: "facts"; enabled?: boolean }
  /** Work history from `experience`. Hidden while `experience` is empty. */
  | { type: "experience"; enabled?: boolean }
  /** Grouped skills from `skills`. */
  | { type: "skills"; enabled?: boolean }
  /** Patents and publications from `patents` / `publications`. */
  | { type: "publications"; enabled?: boolean }
  /** Role cards from `roles`: each role with its evidence. */
  | { type: "roles"; enabled?: boolean };

export type Cta = { href: string; label: string };

/** The panel beside the hero headline: a few hard numbers instead of decoration. */
export type HeroPanel = {
  kicker: string;
  stats: { value: string; label: string }[];
  link?: Cta;
};

export type HeroContent = {
  kicker: string;
  /** Line 1 is plain, line 2 is highlighted in the accent colour. */
  headline: [string, string];
  lede: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  /** Replaces the abstract artwork with a stats panel. */
  panel?: HeroPanel;
};

/** Closing call to action. `links` picks which contact links appear under the button. */
export type ContactContent = {
  headline: [string, string];
  text: string;
  primaryCta: Cta;
  links: ("email" | "linkedin" | "github" | "cv" | "scholar")[];
};

/** A visitor type. Each gets its own page at /for/<id> with its own hero and section order. */
export type Audience = {
  id: string;
  icon: LucideIcon;
  /** Card label on the "who are you?" page, e.g. "Recruiter". */
  label: string;
  /** Card subtitle: who this view is for. */
  who: string;
  /** Card line: what this view shows. */
  shows: string;
  hero: HeroContent;
  /** Closing section for this audience. Defaults to home.contact. */
  contact?: ContactContent;
  sections: HomeSection[];
};

/** A role you're a fit for, with the evidence behind it. Shown in the recruiter view. */
export type RoleFit = { title: string; summary: string; evidence: string[]; href: string; linkLabel: string };

export type Publication = {
  title: string;
  /** e.g. "Co-author", "Sole inventor" */
  role: string;
  /** Venue, or patent status */
  detail: string;
  year?: string;
  /** "published" items are listed first; others are labelled as in progress. */
  status: "published" | "working" | "filed" | "manuscript" | "pending";
  href?: string;
};

export type Experience = {
  role: string;
  company: string;
  /** e.g. "2022 — Present" */
  period: string;
  location?: string;
  /** 2–4 outcome-focused bullets. Numbers beat adjectives. */
  highlights: string[];
  stack?: string;
};

/** Optional CV link, e.g. "/documents/cv.pdf". Leave empty to hide. */
const cvUrl = "/documents/Ahmed_Yusuf_Sebit_CV.pdf";
const github = "https://github.com/Ahmedsebit";
const email = "ahmedamedy@gmail.com";

export const siteConfig = {
  /* ── Identity ─────────────────────────────────────────── */
  name: "Ahmed Yusuf Sebit",
  initials: "AS",
  /** Canonical address used for link previews, sitemap and structured data. Change to your custom domain once its DNS points at GitHub Pages. */
  url: "https://ahmedsebit.github.io",
  title: "Ahmed Yusuf Sebit — Senior Applied Researcher & GenAI Engineer",
  description:
    "Ahmed Yusuf Sebit is a Senior Applied Researcher, GenAI Engineer, AI Engineer and Backend Engineer with 9+ years of experience, building and publishing on production AI systems: agent orchestration, retrieval-grounded generation, and LLM evaluation.",
  tagline: "Production GenAI systems: agents, retrieval-grounded generation, and LLM evaluation.",
  location: "Nairobi, Kenya",

  /* ── Contact & social ─────────────────────────────────── */
  email,
  social: {
    github,
    linkedin: "https://www.linkedin.com/in/ahmedamedy",
    /** Optional — leave empty to hide. */
    x: "",
    scholar: "",
  },
  cvUrl,

  /* ── Profile facts (recruiter "at a glance" panel). Empty values are hidden. ── */
  profile: {
    facts: [
      { label: "Roles", value: "Senior Applied Researcher · GenAI Engineer · AI Engineer · Backend Engineer" },
      { label: "Experience", value: "9+ years in software engineering · Microsoft 2022–2026" },
      { label: "Specialism", value: "Agent orchestration · Retrieval-grounded generation · LLM evaluation" },
      { label: "Location", value: "Nairobi, Kenya · Open to relocation or remote" },
      { label: "Education", value: "MSc Computer Science, University of East London (2026) · BSc IT, JKUAT (2012)" },
      { label: "Patents & papers", value: "1 patent application filed, 2 in progress · 2 peer-reviewed papers (1 as first author) · 3 working papers with public code and evidence" },
      /** TODO (optional): e.g. "Available from March 2027". */
      { label: "Availability", value: "" },
    ],
  },

  /* ── Roles (recruiter view): what I do, and the evidence for each. ── */
  roles: [
    {
      title: "Senior Applied Researcher",
      summary: "Research at Microsoft and as an independent researcher, starting from production problems and ending in published, measurable results.",
      evidence: [
        "First author, cost-efficient LLM-as-a-Judge framework (MSJAR Vol. 23): 83% fidelity with real user edits",
        "Co-author, fair top-k ranking under exposure constraints (MSJAR 2026)",
        "Independent preregistered retrieval lab: 11 experiments, 7 working papers (drafts)",
        "Patent application filed on prompt-injection prevention",
      ],
      href: "/research",
      linkLabel: "Research & publications",
    },
    {
      title: "GenAI Engineer",
      summary: "Production generative AI in Outlook, from agents to safety review.",
      evidence: [
        "Agent orchestration, prompts and reusable skills for proactive drafts and replies",
        "Retrieval-grounded generation over threads, contacts, calendar and files",
        "Azure OpenAI · Semantic Kernel · LangChain · Promptflow",
      ],
      href: "/engineering/outlook-ai-drafting",
      linkLabel: "Outlook AI drafting",
    },
    {
      title: "AI Engineer",
      summary: "Making AI systems measurable, safe and cost-bounded.",
      evidence: [
        "Multi-judge evaluation across 25 quality and safety dimensions",
        "Evaluation datasets, schemas and reporting with NDCG retrieval metrics",
        "Restored production safety-review steps that were being skipped",
      ],
      href: "/engineering/llm-as-a-judge",
      linkLabel: "LLM evaluation",
    },
    {
      title: "Backend Engineer",
      summary: "9+ years of services, APIs and infrastructure.",
      evidence: [
        "Java/Spring Boot microservices for the MySafaricom app",
        "Cargo-booking and proof-of-delivery services at Lori Systems",
        "Python · C#/.NET · Java · Node.js · PostgreSQL · Redis · Kubernetes · AWS · Azure",
      ],
      href: "/for/engineer",
      linkLabel: "Engineering view",
    },
  ] as RoleFit[],

  /* ── Experience (most recent first). The section is hidden while this is empty. ── */
  experience: [
    {
      role: "Software Engineer",
      company: "Microsoft",
      period: "Oct 2022 — Dec 2026",
      highlights: [
        "Built and refined production Outlook AI drafting workflows spanning inbox triage, email-thread understanding, draft generation, communication-style signals, safety review and conditional regeneration.",
        "Engineered agent orchestration, prompts and reusable skills for proactive drafts and single-thread replies, including redundant-draft suppression, already-replied detection and follow-up handling.",
        "Implemented retrieval-grounded generation using email-thread history, related conversations, sender and contact history, user-profile signals, calendar context and relevant files.",
        "Designed a multi-judge LLM evaluation architecture covering 25 quality and safety dimensions, with independent evaluators and conditional execution.",
        "Built evaluation datasets, schemas and reporting workflows, combining LLM-based quality assessments with retrieval metrics including NDCG.",
        "Ran controlled retrieval experiments for Outlook email search, measuring a statistically significant +6.5% NDCG@10 gain from reranking across 800 queries per arm.",
        "Diagnosed and fixed execution paths where safety-review steps were skipped or simulated, restoring the intended production safety-review workflow.",
      ],
      stack: "Python · C#/.NET · Azure OpenAI · Semantic Kernel · Promptflow",
    },
    {
      role: "Software Engineer, Cargo Platform",
      company: "Lori Systems",
      period: "Sep 2020 — Sep 2022",
      highlights: [
        "Designed and built backend services for cargo booking, transporter management, broadcast logistics and electronic proof-of-delivery.",
        "Contributed to service architecture, API integrations, application security and production deployments.",
      ],
      stack: "Python · Node.js · PostgreSQL · Redis · Docker · Kubernetes · AWS",
    },
    {
      role: "Backend Engineer, Moja Business",
      company: "BRCK",
      period: "Sep 2019 — Aug 2020",
      highlights: ["Built backend services for customer analytics and subscriptions, contributing to cloud-based application delivery."],
      stack: "Python · Node.js · PostgreSQL · Redis · Docker · Kubernetes · AWS",
    },
    {
      role: "Backend Engineer",
      company: "Safaricom",
      period: "Mar 2018 — Apr 2019",
      highlights: [
        "Developed and maintained Java/Spring Boot microservices for the MySafaricom app.",
        "Worked across engineering and DevOps on service integration, testing, deployment and monitoring.",
      ],
      stack: "Java · Spring Boot",
    },
    {
      role: "Backend Engineer (concurrent role)",
      company: "Open Gazettes / Andela",
      period: "Mar 2017 — Sep 2019",
      highlights: ["Built backend services and Elasticsearch-powered search and retrieval for legal-information workflows, with CI/CD and production monitoring on AWS."],
      stack: "Python · Node.js · Elasticsearch · AWS",
    },
    {
      role: "Systems Integration Engineer · IT Team Lead · IT Officer",
      company: "Pathologists Lancet Kenya",
      period: "Feb 2012 — Mar 2017",
      highlights: ["Progressed from IT operations to team leadership and systems integration, coordinating requirements, integrations, testing and deployments."],
    },
  ] as Experience[],

  /* ── Skills, grouped. ── */
  skills: [
    { group: "Generative AI & agents", items: ["Agentic AI & agent orchestration", "Retrieval-augmented / grounded generation", "Prompt & skill engineering", "Controlled generation & conditional regeneration", "Azure OpenAI · Semantic Kernel · LangChain · Promptflow"] },
    { group: "LLM evaluation & AI safety", items: ["LLM-as-a-judge & multi-judge evaluation", "Groundedness & relevance evaluation", "Evaluation dataset design & synthetic test data", "Retrieval evaluation (NDCG)", "Privacy assessment · prompt-injection defence"] },
    { group: "Software engineering", items: ["Python · C#/.NET · Java · Node.js", "REST APIs & microservices", "PostgreSQL · Redis · Elasticsearch"] },
    { group: "Cloud & infrastructure", items: ["Azure · Azure AI · Azure ML", "AWS", "Docker · Kubernetes · CI/CD", "Production monitoring"] },
  ],

  /* ── Patents & publications ── */
  patents: [
    { title: "Preventing Prompt Injection Through Variants", role: "Inventor", detail: "Patent application filed", year: "2025", status: "filed" },
    // Titles withheld until filing completes — do not add them here before then.
    { title: "Two further AI patent applications", role: "Inventor", detail: "Details withheld until filing is complete", status: "pending" },
  ] as Publication[],
  publications: [
    { title: "A Cost-Efficient LLM-as-a-Judge Framework for Evaluating Generated Email Drafts", role: "First author, with V. Ho, R. Agrawal, K. Minjire, S. Trajanovski and S. Grell", detail: "Microsoft Research Journal of Applied Research (MSJAR), Vol. 23, pp. 403–411", status: "published" },
    { title: "Fair and Diverse Top-k Ranking under Exact Exposure Constraints", role: "Co-author", detail: "Microsoft Research Journal of Applied Research (MSJAR)", year: "2026", status: "published" },
    { title: "Gates Before Results: Machine-Checkable Adoption Verdicts for Preregistered Retrieval Experiments", role: "Sole author", detail: "Working paper · code and evidence: doi:10.5281/zenodo.25783496", year: "2026", status: "working", href: "/research/gates-before-results" },
    { title: "A Synthetic Personal-Search Benchmark That Publishes Its Own Audit: Coverage, Deduplication and the Limits of Metadata-Derived Labels", role: "Sole author", detail: "Working paper · data and evidence: doi:10.5281/zenodo.25783496", year: "2026", status: "working", href: "/research/synthetic-benchmark-audit" },
    { title: "Paraphrase Twins: What Dense, Hybrid and Re-ranking Stages Trade for Wording Robustness in Personal Search", role: "Sole author", detail: "Working paper · code and evidence: doi:10.5281/zenodo.25783496", year: "2026", status: "working", href: "/research/paraphrase-twins" },
    { title: "Mutation-Aware User Trajectories for Personalized AI Systems: A Judge-Based Study of Relevance in Email Drafting", role: "Author", detail: "Research manuscript", status: "manuscript" },
  ] as Publication[],

  /* ── Theme ────────────────────────────────────────────── */
  theme: {
    /** Default accent colour. One of: ocean, teal, violet, ember, forest, rose. */
    accent: "ocean" as AccentPreset,
    /** "light" | "dark" | "system". "dark" is the navy theme. */
    defaultMode: "dark" as "light" | "dark" | "system",
    /** Show a palette button in the header so visitors can pick an accent. */
    allowVisitorAccent: false,
    /** Show the light/dark toggle in the header. */
    showModeToggle: true,
  },

  /* ── Navigation ───────────────────────────────────────── */
  nav: [
    { href: "/engineering", label: "Engineering" },
    { href: "/research", label: "Research" },
    { href: "/journal", label: "Journal" },
    { href: "/writing", label: "Writing" },
    { href: "/about", label: "About" },
  ],
  navCta: { href: "/contact", label: "Let's talk" },

  footer: {
    statement: ["Senior Applied Researcher & GenAI Engineer.", "Backend systems since 2017. Production GenAI at Microsoft, 2022–2026."],
    note: "Nairobi, Kenya · Open to relocation or remote",
    explore: [
      { href: "/engineering", label: "Engineering" },
      { href: "/research", label: "Research" },
      { href: "/journal", label: "Journal" },
      { href: "/writing", label: "Writing" },
    ],
  },

  /* ── Audiences ────────────────────────────────────────────
   *  The homepage asks "who are you?" and sends each visitor to
   *  /for/<id>. Every audience has its own hero and section order.
   *  The full, unfiltered homepage lives at /explore.
   */
  gate: {
    kicker: "APPLIED RESEARCH · GENAI · AI ENGINEERING · BACKEND",
    headline: ["Hi, I'm Ahmed.", "Who's visiting?"],
    lede: "At Microsoft (2022–2026) I built, and published on, production GenAI: agent orchestration, retrieval-grounded generation, and multi-judge LLM evaluation. Pick the view that fits you; you can switch at any time.",
    /** Short credential strip under the intro. */
    proof: ["Ex-Microsoft · production GenAI", "9+ years in software", "First-author MSJAR paper", "Patent application filed"],
    /** The fourth card, which opens the full homepage at /explore. */
    explore: { label: "Just exploring", who: "Curious visitors", shows: "A bit of everything" },
  },

  audiences: [
    {
      id: "recruiter",
      icon: Briefcase,
      label: "Recruiter",
      who: "Recruiters & hiring managers",
      shows: "Role fit, experience, skills, CV",
      hero: {
        kicker: "FOR RECRUITERS & HIRING MANAGERS",
        headline: ["Senior Applied Researcher", "& GenAI Engineer."],
        lede: "Also an AI engineer and backend engineer, with 9+ years in software. At Microsoft (2022–2026) I built production GenAI for Outlook (agents, retrieval-grounded generation, LLM evaluation) and published on it as first author. Based in Nairobi, open to relocation or remote.",
        primaryCta: cvUrl ? { href: cvUrl, label: "Download CV" } : { href: "/contact", label: "Get in touch" },
        secondaryCta: { href: "#work", label: "See selected work" },
        panel: {
          kicker: "IN NUMBERS",
          stats: [
            { value: "9+", label: "years in software engineering" },
            { value: "4 yrs", label: "building production GenAI at Microsoft (2022–2026)" },
            { value: "2 + 3", label: "peer-reviewed papers (1 first-author) + working papers" },
            { value: "4", label: "roles: research, GenAI, AI and backend engineering" },
          ],
          link: { href: "https://www.linkedin.com/in/ahmedamedy", label: "LinkedIn profile" },
        },
      },
      contact: {
        headline: ["Hiring for applied research", "or GenAI roles?"],
        text: "Senior Applied Researcher, GenAI, AI and backend engineering roles. Based in Nairobi, open to relocation or remote. My CV has the full detail.",
        primaryCta: cvUrl ? { href: cvUrl, label: "Download CV" } : { href: `mailto:${email}`, label: "Email me" },
        links: ["cv", "email", "linkedin"],
      },
      sections: [
        { type: "hero" },
        { type: "facts" },
        { type: "roles" },
        { type: "experience" },
        { type: "projects", slugs: ["outlook-ai-drafting", "cost-efficient-judge", "llm-as-a-judge"], kicker: "SELECTED WORK", title: "What I've built.", description: "Production GenAI, evaluation, and retrieval work." },
        { type: "skills" },
        { type: "publications" },
        { type: "contact" },
      ],
    },
    {
      id: "researcher",
      icon: FlaskConical,
      label: "Researcher",
      who: "Researchers & collaborators",
      shows: "Questions, methods, research projects, notes",
      hero: {
        kicker: "FOR RESEARCHERS & COLLABORATORS",
        headline: ["Questions I'm", "investigating."],
        lede: "How reliable are LLM judges, and how should they be composed? How should personalised AI systems track changing user signals? How do we rank fairly under exposure constraints, and defend models against prompt injection? My questions come from building production GenAI systems.",
        primaryCta: { href: "/research", label: "Research directions" },
        secondaryCta: { href: "/research#publications", label: "Publications" },
        panel: {
          kicker: "LATEST PAPER · MSJAR VOL. 23 · FIRST AUTHOR",
          stats: [
            { value: "83%", label: "judge fidelity with real user edits" },
            { value: "82%", label: "fewer tokens from a shared representation" },
            { value: "90%", label: "failures caught, at 0% false positives" },
            { value: "≤3", label: "LLM calls per evaluation, worst case" },
          ],
          link: { href: "/engineering/cost-efficient-judge", label: "Read the case study" },
        },
      },
      contact: {
        headline: ["Interested in", "collaborating?"],
        text: "I'm glad to discuss LLM evaluation and judge reliability, personalised AI, retrieval and fair ranking, or to read and comment on a draft.",
        primaryCta: { href: "/contact", label: "Get in touch" },
        links: ["email", "scholar", "linkedin"],
      },
      sections: [
        { type: "hero" },
        { type: "research" },
        { type: "publications" },
        { type: "projects", slugs: ["personal-search-lab", "cost-efficient-judge", "search-relevance"], kicker: "RESEARCH PROJECTS", title: "From production to research.", description: "Preregistered retrieval experiments, evaluation methodology, and ranking." },
        { type: "journal" },
        { type: "about" },
        { type: "contact" },
      ],
    },
    {
      id: "engineer",
      icon: Terminal,
      label: "Engineer",
      who: "Engineers & technical peers",
      shows: "Systems, architecture, trade-offs, code",
      hero: {
        kicker: "FOR ENGINEERS",
        headline: ["How I build", "and measure systems."],
        lede: "From Java microservices at Safaricom and logistics platforms at Lori Systems to agent orchestration and evaluation pipelines at Microsoft: the architecture, the trade-offs, and what the metrics did and didn't show.",
        primaryCta: { href: "/engineering", label: "Engineering portfolio" },
        secondaryCta: { href: github, label: "GitHub" },
        panel: {
          kicker: "ARCHITECTURE · COST-EFFICIENT LLM-AS-A-JUDGE",
          stats: [
            { value: "1", label: "read of the thread, shared by every judge" },
            { value: "6", label: "fail-fast safety gates, run in series" },
            { value: "≤3", label: "LLM calls per evaluation (mean 2.2)" },
            { value: "82%", label: "token savings vs. per-judge reads" },
          ],
          link: { href: "/engineering/cost-efficient-judge", label: "See the architecture" },
        },
      },
      contact: {
        headline: ["Want to talk", "architecture?"],
        text: "Happy to compare notes on evaluation pipelines, agent orchestration, safety gates and backend systems.",
        primaryCta: { href: "/contact", label: "Get in touch" },
        links: ["email", "github", "linkedin"],
      },
      sections: [
        { type: "hero" },
        { type: "projects", slugs: ["cost-efficient-judge", "outlook-ai-drafting", "personal-search-lab", "llm-as-a-judge"], kicker: "SYSTEMS", title: "Engineering ideas into working systems.", description: "Each project covers the problem, the architecture, and the lessons." },
        { type: "skills" },
        { type: "experience" },
        { type: "journal" },
        { type: "contact" },
      ],
    },
  ] satisfies Audience[] as Audience[],

  /* ── Full homepage (/explore) ─────────────────────────────── */
  home: {
    /** Order + visibility. Section numbers ("01 /", "02 /"…) are assigned automatically. */
    sections: [
      { type: "hero", enabled: true },
      { type: "intro", enabled: true },
      { type: "projects", enabled: true },
      { type: "research", enabled: true },
      { type: "journal", enabled: true },
      { type: "writing", enabled: false },
      { type: "about", enabled: true },
      { type: "contact", enabled: true },
    ] satisfies HomeSection[],
    /** Show "01 / …" style numbers on section kickers. */
    numberSections: true,

    hero: {
      kicker: "APPLIED RESEARCH · GENAI · AI ENGINEERING · BACKEND",
      /** Line 1 is plain, line 2 is highlighted in the accent colour. */
      headline: ["Building intelligent systems.", "Exploring what comes next."],
      lede:
        "I'm Ahmed Yusuf Sebit, a Senior Applied Researcher and GenAI, AI and backend engineer with 9+ years in software engineering. At Microsoft (2022–2026) I built production AI drafting workflows for Outlook, and I research LLM evaluation, personalisation, and retrieval.",
      primaryCta: { href: "/engineering", label: "Explore my work" },
      panel: {
        kicker: "AT A GLANCE",
        stats: [
          { value: "9+", label: "years in software engineering" },
          { value: "2 + 3", label: "peer-reviewed papers (1 first-author) + working papers" },
          { value: "83%", label: "judge fidelity with real user edits" },
          { value: "25", label: "quality & safety dimensions evaluated in production" },
        ],
        link: { href: "/engineering/cost-efficient-judge", label: "Featured architecture" },
      } as HeroPanel,
      secondaryCta: { href: "/research", label: "Explore research" },
      metaLeft: "NAIROBI, KENYA · WORKING GLOBALLY",
      metaRight: "9+ YEARS · EX-MICROSOFT",
      art: {
        show: true,
        /** Optional small labels around the artwork. Leave empty to hide. */
        coreCaption: "",
        labelTop: "",
        labelBottom: "",
        /** Slowly rotate the rings (respects reduced-motion preferences). */
        animate: true,
      },
      /** Show a small "available for…" status dot in the kicker. */
      showStatusDot: true,
    },

    intro: {
      kicker: "A PRACTICE BUILT AROUND",
      text: "Engineering with care. Researching with curiosity. Building for the real world.",
      index: "AS / 2026—",
    },

    projects: {
      kicker: "SELECTED WORK",
      title: "Engineering ideas into working systems.",
      description:
        "A selection of engineering, product, and applied AI work. Each project has its own story, trade-offs, and lessons.",
      linkLabel: "View all projects",
    },

    research: {
      kicker: "RESEARCH DIRECTIONS",
      headline: ["Questions worth", "investigating."],
      text: "Questions that come from building production GenAI: how to evaluate it, personalise it, ground it in retrieval, and keep it safe.",
    },

    journal: {
      kicker: "FIELD NOTES",
      title: "Thinking in public.",
      description:
        "A research journal for questions in progress, experiments, paper reviews, and practical discoveries.",
      linkLabel: "Open the journal",
      /** Max number of published entries to show. */
      limit: 3,
      /** Show the planned topics below while there are no published entries. Off by default: an empty journal reads better hidden. */
      showPlaceholderTopics: false,
      /** Planned topics (only shown when showPlaceholderTopics is true and nothing is published). */
      placeholderTopics: [
        { type: "RESEARCH NOTE", category: "AI EVALUATION", title: "What makes an LLM judge reliable?", summary: "A working set of questions about consistency, evaluator agreement, and the limits of automated assessment.", label: "Research notebook" },
        { type: "EXPERIMENT", category: "INFORMATION RETRIEVAL", title: "Thinking beyond a single ranking metric", summary: "Notes on interpreting relevance experiments and connecting offline metrics to user value.", label: "Experiment log" },
      ],
    },

    writing: {
      kicker: "WRITING",
      title: "Ideas, explained with care.",
      description: "Long-form technical writing, tutorials, and considered perspectives.",
      linkLabel: "Read all articles",
      limit: 3,
    },

    about: {
      kicker: "A LITTLE ABOUT ME",
      headline: ["Curious by nature.", "Practical by design."],
      paragraphs: [
        "I started in IT operations at a pathology lab in Nairobi, moved into backend engineering at Safaricom, Andela, BRCK and Lori Systems, and from 2022 to 2026 built production GenAI systems at Microsoft.",
        "Along the way I've filed a patent application on prompt-injection prevention (with two more in progress), published a cost-efficient LLM-as-a-Judge framework as first author, co-authored a paper on fair ranking, and completed an MSc in Computer Science. This site documents that work, my research directions, and lessons from building.",
      ],
      linkLabel: "More about my journey",
    },

    contact: {
      kicker: "START A CONVERSATION",
      headline: ["Have a problem worth", "thinking through?"],
      text: "Open to thoughtful conversations about engineering, applied AI, research, and collaboration.",
      ctaLabel: "Get in touch",
    },
  },

  /* ── Content (journal & writing) ──────────────────────── */
  content: {
    /** Words per minute used for "x min read". */
    wordsPerMinute: 220,
    showReadingTime: true,
    /** Show a table of contents on entries with at least this many headings (0 disables). */
    tocMinHeadings: 3,
    /** Shiki themes used for code blocks. https://shiki.style/themes */
    codeTheme: { light: "github-light", dark: "github-dark-dimmed" },
  },

  /* ── Projects ─────────────────────────────────────────── */
  projects: [
    {
      slug: "outlook-ai-drafting",
      highlight: { value: "Outlook", label: "production GenAI drafting at Microsoft" },
      category: "GENERATIVE AI · MICROSOFT",
      title: "Outlook AI Drafting",
      description: "Production AI drafting workflows for Outlook: agent orchestration, retrieval-grounded generation, safety review, and conditional regeneration.",
      stack: "Agents · RAG · Azure OpenAI · Evaluation",
      tone: "blue",
      featured: true,
      showOnEngineering: true,
      detail: {
        category: "GENERATIVE AI / PRODUCTION SYSTEMS",
        summary: "Production AI drafting workflows in Outlook spanning inbox triage, email-thread understanding, draft generation, communication-style signals, safety review, and conditional regeneration.",
        role: "Software Engineer, Microsoft (Oct 2022 — Dec 2026)",
        stack: "Python · C#/.NET · Azure OpenAI · Semantic Kernel · Promptflow",
        inProgress: false,
        sections: [
          { heading: "The problem", body: "A useful draft has to understand the thread, know what the user already did, draw on the right context, sound like the user, and never make an unsafe commitment or leak private information. And it must not appear when it isn't needed." },
          { heading: "Agent orchestration", body: "I engineered the orchestration, prompts, and reusable skills behind proactive drafts and single-thread replies, including redundant-draft suppression, already-replied detection, and follow-up handling." },
          { heading: "Retrieval-grounded generation", body: "Drafts are grounded in email-thread history, related conversations, sender and contact history, user-profile signals, calendar context, and relevant files and documents." },
          { heading: "Safety and evaluation", body: "Generated drafts pass through privacy and safety review with conditional regeneration. I diagnosed and fixed execution paths where safety-review steps were being skipped or simulated, restoring the intended production behaviour. Quality is measured by a multi-judge evaluation architecture (see the LLM-as-a-Judge case study)." },
          { heading: "Note", body: "This page describes the work at the level of detail that can be shared publicly." },
        ],
      },
    },
    {
      slug: "llm-as-a-judge",
      highlight: { value: "25", label: "quality & safety dimensions, independent judges" },
      category: "LLM EVALUATION",
      title: "Multi-Judge LLM Evaluation",
      description: "Production evaluation for AI email drafts: independent LLM judges across 25 quality and safety dimensions, with datasets, reporting and retrieval metrics.",
      stack: "LLM-as-a-Judge · Datasets · NDCG",
      tone: "violet",
      featured: false,
      showOnEngineering: true,
      detail: {
        category: "APPLIED AI / EVALUATION",
        summary: "A multi-judge LLM evaluation architecture for AI-generated email drafts, replies, and prompt recommendations, covering 25 quality and safety dimensions, and a published cost-efficient judge framework that predicts how users will edit drafts.",
        role: "Designer and engineer, Microsoft · First author (MSJAR Vol. 23)",
        stack: "Python · LLM-as-a-Judge · Evaluation datasets · Retrieval metrics (NDCG)",
        inProgress: false,
        sections: [
          { heading: "The problem", body: "A single subjective score can't tell you why a generated draft is good or bad. Production drafting needs explicit, repeatable assessment of both quality and safety, and the judges themselves need to be trustworthy." },
          { heading: "Architecture", body: "Independent evaluators each assess one dimension, such as relevance, correctness, audience fit, commitment safety, privacy, tone, or clarity of the ask. That makes 25 quality and safety dimensions in total. Conditional execution runs only the judges that apply to a given draft." },
          { heading: "Datasets and reporting", body: "I built the evaluation datasets, schemas, and reporting workflows for proactive drafts, replies, and prompt recommendations, combining LLM-based quality assessments with retrieval metrics including NDCG." },
          { heading: "Published architecture", body: "The cost-efficient, section-aware version of this framework is published in MSJAR Vol. 23 (first author). Its architecture, results and design trade-offs are covered in a separate case study.", link: { href: "/engineering/cost-efficient-judge", label: "Cost-Efficient LLM-as-a-Judge architecture" } },
          { heading: "Related research", body: "A follow-up manuscript, \"Mutation-Aware User Trajectories for Personalized AI Systems: A Judge-Based Study of Relevance in Email Drafting\", studies relevance with this judge-based approach." },
        ],
      },
    },
    {
      slug: "cost-efficient-judge",
      highlight: { value: "≤3", label: "LLM calls per evaluation · 82% fewer tokens" },
      href: "/engineering/cost-efficient-judge",
      category: "ARCHITECTURE · PUBLISHED",
      title: "Cost-Efficient LLM-as-a-Judge",
      description: "Reason once, judge many times: a shared intermediate representation, a fail-fast six-gate safety spine, and a hard budget of three LLM calls per evaluation. Published in MSJAR (first author).",
      stack: "Architecture · Safety gates · MSJAR Vol. 23",
      tone: "blue",
      featured: true,
      showOnEngineering: true,
    },
    {
      slug: "personal-search-lab",
      highlight: { value: "9", label: "preregistered experiments · 3 working papers · 0 changes adopted silently" },
      href: "/research/personal-search-lab",
      category: "RESEARCH · OPEN SOURCE",
      title: "Personal Search Agent Lab",
      description: "Preregistered retrieval experiments, from BM25 to dense, hybrid and cross-encoder search: gates frozen before results, machine-checkable verdicts, and honest negative results.",
      stack: "Python · BM25 · Embeddings · RRF · Cross-encoders",
      tone: "green",
      featured: true,
      showOnEngineering: true,
    },
    {
      slug: "search-relevance",
      highlight: { value: "+6.5%", label: "NDCG@10 from reranking in Outlook search · significant, 800 queries/arm" },
      category: "INFORMATION RETRIEVAL",
      title: "Search, Retrieval & Fair Ranking",
      description: "From Elasticsearch-powered legal search to retrieval evaluation for GenAI and fair top-k ranking research.",
      stack: "Elasticsearch · NDCG · Ranking",
      tone: "green",
      featured: false,
      showOnEngineering: true,
      detail: {
        category: "INFORMATION RETRIEVAL",
        summary: "Retrieval and ranking work spanning production search, retrieval evaluation for generative AI, and published research on fair ranking.",
        role: "Backend engineer, ML engineer, and co-author",
        stack: "Python · Elasticsearch · Retrieval evaluation · NDCG",
        inProgress: false,
        sections: [
          { heading: "Legal-information search (Open Gazettes)", body: "Built backend services and Elasticsearch-powered search and retrieval for legal-information workflows, supporting content discovery, with CI/CD and production monitoring on AWS." },
          { heading: "Retrieval for generative AI (Microsoft)", body: "Retrieval-grounded generation draws on thread history, related conversations, contact history, calendar context, and documents. Retrieval quality is measured alongside LLM judgements using metrics such as NDCG." },
          { heading: "Reranking for Outlook email search (Microsoft)", body: "Ran controlled retrieval experiments for Outlook email search and measured a statistically significant +6.5% NDCG@10 gain from reranking, across 800 queries per arm." },
          { heading: "Fair ranking research", body: "Co-authored \"Fair and Diverse Top-k Ranking under Exact Exposure Constraints\", published in the Microsoft Research Journal of Applied Research (MSJAR), 2026." },
        ],
      },
    },
    {
      slug: "carribu",
      highlight: { value: "Founder", label: "school transport platform: operations, drivers, parents" },
      category: "PRODUCT ENGINEERING",
      title: "Carribu",
      description: "A school transportation platform connecting operational workflows, drivers, and parents.",
      stack: "Backend · Mobile · SaaS",
      tone: "sand",
      featured: false,
      showOnEngineering: true,
      detail: {
        category: "PRODUCT ENGINEERING / SAAS",
        summary: "A school transportation management platform designed to connect school operations, drivers, and parents.",
        role: "Founder and engineering lead",
        stack: "Backend Engineering · Mobile Applications · SaaS",
        inProgress: true,
        sections: [
          { heading: "The problem", body: "Schools need dependable visibility and coordination across student transport operations, driver workflows, and parent communication." },
          { heading: "What I built", body: "As founder and engineering lead, I worked across the backend services and the mobile experiences for drivers and parents, connecting them to schools' operational workflows." },
        ],
      },
    },
    {
      slug: "wallinde",
      highlight: { value: "Concept", label: "school safety inspections and monitoring" },
      category: "SCHOOL SAFETY",
      title: "Wallinde",
      description: "A school safety and assurance concept for inspections, monitoring, and preventive workflows.",
      stack: "IoT · SaaS · Systems Design",
      tone: "sand",
      featured: false,
      showOnEngineering: true,
      detail: {
        category: "SCHOOL SAFETY / SYSTEMS DESIGN",
        summary: "A school safety and assurance concept focused on preventive checks, monitoring, and accountable safety workflows.",
        role: "Product and systems design",
        stack: "IoT · SaaS · Systems Architecture",
        inProgress: true,
        sections: [
          { heading: "The problem", body: "Schools need consistent safety inspections, clear accountability, and early visibility into potential hazards." },
          { heading: "Status", body: "Wallinde is at the concept and systems-design stage, combining inspection workflows, IoT monitoring, and a SaaS dashboard. It is not a deployed product." },
        ],
      },
    },
  ] satisfies Project[] as Project[],

  /* ── Research areas ───────────────────────────────────── */
  researchAreas: [
    { id: "llm-evaluation", icon: BrainCircuit, title: "LLM Evaluation", short: "Multi-judge evaluation, groundedness, and evaluator reliability.", text: "How should LLM judges be designed, composed, and trusted? Building on a production multi-judge architecture covering 25 quality and safety dimensions, and a published cost-efficient judge framework that predicts section-level user edits (83% judge fidelity, ≤3 LLM calls per evaluation)." },
    { id: "personalised-ai", icon: UserRound, title: "Personalised AI Systems", short: "User signals, trajectories, and relevance in generation.", text: "How should AI systems represent and serve changes in user signals over time? Explored in a research manuscript on mutation-aware user trajectories and judge-based relevance in email drafting." },
    { id: "retrieval-and-ranking", icon: Search, title: "Retrieval & Fair Ranking", short: "Retrieval-grounded generation, ranking, and exposure fairness.", text: "How do retrieval and ranking systems become more useful, robust and fair, and how do we know a change really helped? Interests include preregistered retrieval experiments with adoption gates (the Personal Search Agent Lab), paraphrase robustness, retrieval-grounded generation, and top-k ranking under exact exposure constraints (MSJAR 2026)." },
    { id: "ai-safety", icon: ShieldCheck, title: "AI Safety & Robustness", short: "Prompt-injection defence, safety review, and privacy.", text: "How do we make GenAI systems robust in production? Interests include prompt-injection prevention (patent application filed, 2025), safety-review pipelines that actually execute, privacy assessment, and commitment safety." },
  ] satisfies ResearchArea[] as ResearchArea[],
};

export function projectHref(p: Project) {
  return p.href ?? `/engineering/${p.slug}`;
}
