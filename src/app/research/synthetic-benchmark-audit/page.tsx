import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";

/* Working paper landing page. Figures come from the paper (public/documents/synthetic-benchmark-audit.pdf)
   and the evidence in github.com/Ahmedsebit/personal_search_agent_lab/tree/main/evidence. Keep them in sync. */

const PDF = "/documents/synthetic-benchmark-audit.pdf";
const EVIDENCE = "https://github.com/Ahmedsebit/personal_search_agent_lab/tree/main/evidence";
const DOI = "10.5281/zenodo.25783496";
const DOI_URL = `https://doi.org/${DOI}`;

export const metadata: Metadata = {
  title: "A Synthetic Personal-Search Benchmark That Publishes Its Own Audit — Working paper",
  description: "A fully synthetic email-search benchmark released with its coverage audit, three metadata-labelled scenarios that failed before human review, and a deduplicated, hash-frozen version 3.",
};

const stats = [
  { value: "155", label: "unique queries out of 200; 45 were exact repeats" },
  { value: "6", label: "distinct strings behind a 25-query attachment scenario" },
  { value: "0.242", label: "NDCG@10 for paraphrased queries, against 0.931 for canonical wording" },
  { value: "3 of 3", label: "metadata-labelled scenarios that failed before any human review" },
];

const failures: [string, string, string][] = [
  ["Recipient", "Couldn't be generated", "Every person in the corpus receives 111–170 emails, above the frozen limit of 60 relevant emails per query. All 30 proposals were rejected."],
  ["Subject", "No headroom", "The unchanged lexical control already scored 1.000 NDCG@10, so no change could ever register as an improvement."],
  ["Date range", "Circular", "Scores went from 0.048 to exactly 1.000 under a date filter that implements the same rule the labels were derived from."],
];

const bibtex = `@misc{sebit2026benchmark,
  title  = {A Synthetic Personal-Search Benchmark That Publishes Its Own
            Audit: Coverage, Deduplication and the Limits of
            Metadata-Derived Labels},
  author = {Sebit, Ahmed Yusuf},
  year   = {2026},
  note   = {Working paper},
  url    = {https://ahmedsebit.github.io/research/synthetic-benchmark-audit/}
}`;

export default function SyntheticBenchmarkAuditPage() {
  return (
    <div className="container content-page detail-page arch-page">
      <Link href="/research" className="back-link">← Research</Link>
      <span className="eyebrow">WORKING PAPER / TEST COLLECTIONS</span>
      <h1>A benchmark that<br /><em>publishes its own audit.</em></h1>
      <p className="page-lede">Real mailboxes can&apos;t be shared, so personal email search has few test collections anyone can check. This paper releases a fully synthetic one, and with it the audit of what it can and can&apos;t measure.</p>
      <span className="status-label">Working paper · December 2026 · sole author · synthetic data · not peer reviewed</span>

      <div className="detail-meta">
        <div><small>AUTHOR</small><b>Ahmed Yusuf Sebit · independent research</b></div>
        <div><small>CORPUS</small><b>2,000 generated emails, 30 invented people, 200 queries in 8 scenarios</b></div>
        <div><small>RELEASE</small><b>Version 3: 155 unique queries, 6,381 judgements, frozen by SHA-256</b></div>
        <div><small>EVIDENCE</small><b>Generator, benchmark cards, label sheets and per-query baselines: <a href={DOI_URL} target="_blank" rel="noreferrer">doi:{DOI}</a></b></div>
      </div>

      <div className="repo-links">
        <a href={PDF} className="button button-dark" download>Read the paper (PDF) <Download size={16} /></a>
        <a href={EVIDENCE} target="_blank" rel="noreferrer" className="button button-quiet">Data on GitHub <ArrowUpRight size={16} /></a>
        <a href={DOI_URL} target="_blank" rel="noreferrer" className="button button-quiet">Zenodo archive (DOI) <ArrowUpRight size={16} /></a>
      </div>

      <div className="stat-grid">
        {stats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
      </div>

      <section className="detail-section">
        <h2>The audit</h2>
        <p>Before designing an experiment on it, every query was annotated for what it could measure. The benchmark looked like eight comparable scenarios of 25 queries. In practice:</p>
        <ul>
          <li><b>Duplicates.</b> Only 155 of the 200 query strings are unique. The attachment scenario has six, one of them repeated 14 times, so deduplication alone moves its score from 0.510 to 0.621.</li>
          <li><b>Missing fields and time.</b> No query mentions a recipient or a subject line, and all 50 temporal queries use the single word &quot;latest&quot;.</li>
          <li><b>A capped scenario.</b> 22 of 25 person queries already sit at the maximum Recall@50 the evaluation depth allows. That scenario measures name resolution, not ranking.</li>
          <li><b>One designed effect dominates.</b> All 28 zero-scoring queries use a paraphrased topic term. A &quot;topic&quot; or &quot;recency&quot; result is mostly a paraphrase result.</li>
        </ul>
      </section>

      <section className="detail-section">
        <h2>Three failures before any human looked</h2>
        <p>The obvious fix is to add the missing scenarios with labels derived from email metadata. All three attempts failed on automated evidence alone:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Scenario</th><th>Failure</th><th>Why</th></tr></thead>
            <tbody>{failures.map(([s, f, w]) => <tr key={s}><td>{s}</td><td>{f}</td><td>{w}</td></tr>)}</tbody>
          </table>
        </div>
        <p>The paper proposes three automated checks any machine-labelled scenario should pass before it reaches a human assessor: <b>generatability</b> (enough queries fall within the bounds), <b>headroom</b> (the baseline isn&apos;t already at the ceiling) and <b>circularity</b> (the change being tested doesn&apos;t implement the labelling rule).</p>
      </section>

      <section className="detail-section">
        <h2>What&apos;s released</h2>
        <p>Version 3 keeps the 155 unique queries with their original generator-written judgements, removes 45 duplicates (no conflicts), records the provenance of every row, and is frozen by the SHA-256 hash of its query file. The baseline (BM25 with context-aware normalisation) scores NDCG@10 0.625. The paper includes a datasheet with intended and out-of-scope uses.</p>
      </section>

      <section className="detail-section">
        <h2>What the paper does not claim</h2>
        <p>The data is synthetic and no judgement has been checked by a person: &quot;gold&quot; here means generator-written, not human-assessed. Version 3 keeps the original coverage gaps. The three proposed checks come from three scenarios in one benchmark and haven&apos;t been tested elsewhere.</p>
      </section>

      <section className="detail-section">
        <h2>Cite</h2>
        <pre className="code-block"><code>{bibtex}</code></pre>
      </section>

      <div className="detail-callout">
        <b>Part of the Personal Search Agent Lab</b>
        <p>This is the benchmark behind <Link href="/research/gates-before-results">Gates Before Results</Link> and <Link href="/research/paraphrase-twins">Paraphrase Twins</Link>. See the <Link href="/research/personal-search-lab">lab overview</Link>.</p>
      </div>
    </div>
  );
}
