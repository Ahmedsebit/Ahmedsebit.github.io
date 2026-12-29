import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = { title: "About", description: siteConfig.description };

export default function AboutPage() {
  return (
    <div className="container content-page">
      <span className="eyebrow">ABOUT / PROFILE</span>
      <h1>From IT operations<br /><em>to production GenAI.</em></h1>
      <p className="page-lede">I&apos;m {siteConfig.name}, a Senior Applied Researcher, GenAI Engineer, AI Engineer and Backend Engineer with 9+ years of software engineering experience. At Microsoft (2022–2026) I built and improved production enterprise AI systems.</p>
      <div className="content-columns">
        <article>
          <h2>My path</h2>
          <p>I started in 2012 at Pathologists Lancet Kenya, moving from IT operations to IT team lead and systems integration. From 2017 I worked as a backend engineer: Elasticsearch-powered legal search at Open Gazettes / Andela, Java/Spring Boot microservices for the MySafaricom app, analytics and subscription services at BRCK, and cargo and logistics platforms at Lori Systems.</p>
          <p>From October 2022 to December 2026 I was at Microsoft, building AI drafting workflows for Outlook. That work spans agent orchestration, retrieval-grounded generation, contextual reasoning, conditional regeneration, privacy and safety review, and a multi-judge LLM evaluation architecture covering 25 quality and safety dimensions.</p>
          <h2>Research</h2>
          <p>Building production AI raises research questions, and I follow them. I&apos;m an inventor on a filed patent application on prompt-injection prevention, with two more AI patent applications in progress. I&apos;m first author of &ldquo;A Cost-Efficient LLM-as-a-Judge Framework for Evaluating Generated Email Drafts&rdquo; (MSJAR Vol. 23) and co-author of &ldquo;Fair and Diverse Top-k Ranking under Exact Exposure Constraints&rdquo; (MSJAR, 2026), and I&apos;m writing up a judge-based study of relevance in email drafting.</p><p>I also run an independent research programme, the <Link className="inline-link" href="/research/personal-search-lab">Personal Search Agent Lab</Link>. It holds eleven preregistered retrieval experiments on an open synthetic benchmark, with acceptance gates frozen before any results, and seven working papers in draft.</p>
          <h2>What I care about</h2>
          <ul>
            <li>AI systems whose quality and safety are measured, not assumed.</li>
            <li>Safety checks that actually run in production.</li>
            <li>Backend systems that are dependable, observable, and maintainable.</li>
            <li>Research that is reproducible and honest about its limitations.</li>
          </ul>
        </article>
        <aside className="profile-aside">
          <span className="eyebrow">AT A GLANCE</span>
          <div><b>Roles</b><span>Senior Applied Researcher · GenAI Engineer · AI Engineer · Backend Engineer</span></div><div><b>Previously</b><span>Software Engineer, Microsoft (Oct 2022 – Dec 2026)</span></div>
          <div><b>Experience</b><span>9+ years in software engineering</span></div>
          <div><b>Education</b><span>MSc Computer Science, University of East London (2026)<br />BSc Information Technology, JKUAT (2012)</span></div>
          <div><b>Location</b><span>Nairobi, Kenya · Open to relocation or remote</span></div>
          <div><b>Interests</b><span>LLM evaluation, agents, retrieval, personalisation, AI safety</span></div>
          <a className="text-link" href="/contact">Contact me <ArrowUpRight size={15} /></a>
        </aside>
      </div>
    </div>
  );
}
