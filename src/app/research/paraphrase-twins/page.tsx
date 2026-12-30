import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";

/* Working paper landing page. Figures come from the paper (public/documents/paraphrase-twins.pdf)
   and the per-query twin runs in github.com/Ahmedsebit/personal_search_agent_lab/tree/main/evidence. Keep them in sync. */

const PDF = "/documents/paraphrase-twins.pdf";
const EVIDENCE = "https://github.com/Ahmedsebit/personal_search_agent_lab/tree/main/evidence";
const DOI = "10.5281/zenodo.25783496";
const DOI_URL = `https://doi.org/${DOI}`;

export const metadata: Metadata = {
  title: "Paraphrase Twins — Working paper",
  description: "117 query pairs that differ only in wording: dense retrieval cuts the wording gap from 0.664 to 0.157, but every neural stage also lowers the wording that already worked.",
};

const stats = [
  { value: "117", label: "twin families: two queries, one word apart, same judgements" },
  { value: "0.664 → 0.157", label: "mean wording gap, lexical control to dense retrieval" },
  { value: "−0.137", label: "dense retrieval's drop on the canonical wording (51 of 117 pairs worse)" },
  { value: "3 of 3", label: "neural stages that lower the wording that already worked" },
];

const rows: [string, string, string, string, string][] = [
  ["Lexical control", "0.908", "0.244", "0.664", "—"],
  ["Lexicon expansion (oracle)", "0.908", "0.908", "0.000", "0.000"],
  ["Dense retrieval", "0.771", "0.651", "0.157", "−0.137 [−0.184, −0.092]"],
  ["Hybrid (rank fusion)", "0.873", "0.624", "0.256", "−0.035 [−0.061, −0.012]"],
  ["Cross-encoder reranking", "0.865", "0.536", "0.385", "−0.043 [−0.076, −0.015]"],
];

const bibtex = `@misc{sebit2026twins,
  title  = {Paraphrase Twins: What Dense, Hybrid and Re-ranking Stages
            Trade for Wording Robustness in Personal Search},
  author = {Sebit, Ahmed Yusuf},
  year   = {2026},
  note   = {Working paper},
  url    = {https://ahmedsebit.github.io/research/paraphrase-twins/}
}`;

export default function ParaphraseTwinsPage() {
  return (
    <div className="container content-page detail-page arch-page">
      <Link href="/research" className="back-link">← Research</Link>
      <span className="eyebrow">WORKING PAPER / RETRIEVAL ROBUSTNESS</span>
      <h1>Paraphrase<br /><em>Twins.</em></h1>
      <p className="page-lede">Someone who asks for the &quot;rollout plan&quot; instead of the &quot;deployment plan&quot; expects the same answer. Twin queries hold everything fixed except one word, so any difference in score is caused by wording alone.</p>
      <span className="status-label">Working paper · December 2026 · sole author · synthetic data · not peer reviewed</span>

      <div className="detail-meta">
        <div><small>AUTHOR</small><b>Ahmed Yusuf Sebit · independent research</b></div>
        <div><small>TWINS</small><b>117 families, 234 queries, built from a fixed ten-pair lexicon</b></div>
        <div><small>SYSTEMS</small><b>BM25 control · lexicon expansion · MiniLM dense · rank fusion · cross-encoder</b></div>
        <div><small>EVIDENCE</small><b>Per-query twin runs and gate reports: <a href={DOI_URL} target="_blank" rel="noreferrer">doi:{DOI}</a></b></div>
      </div>

      <div className="repo-links">
        <a href={PDF} className="button button-dark" download>Read the paper (PDF) <Download size={16} /></a>
        <a href={EVIDENCE} target="_blank" rel="noreferrer" className="button button-quiet">Evidence on GitHub <ArrowUpRight size={16} /></a>
        <a href={DOI_URL} target="_blank" rel="noreferrer" className="button button-quiet">Zenodo archive (DOI) <ArrowUpRight size={16} /></a>
      </div>

      <div className="stat-grid">
        {stats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
      </div>

      <section className="detail-section">
        <h2>Results</h2>
        <p>Mean NDCG@10 on each wording, the within-pair gap, and the change on the canonical side against the control (95% bootstrap interval).</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>System</th><th>Canonical</th><th>Paraphrase</th><th>Gap</th><th>Canonical change</th></tr></thead>
            <tbody>{rows.map(([s, c, p, g, d]) => <tr key={s}><td>{s}</td><td>{c}</td><td>{p}</td><td>{g}</td><td>{d}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="detail-section">
        <h2>The finding</h2>
        <p>All the preregistered robustness gates passed. Dense retrieval made the system most consistent across wordings: the gap fell from 0.664 to 0.157 and the weaker wording rose from 0.244 to 0.633.</p>
        <p>But every neural stage also lowered the score of the wording that already worked, and for all three the interval excludes zero. The preregistered rule against &quot;levelling down&quot; only required the weaker wording to rise, which it did, because paraphrase gains were about three times the losses. So the rule caught complete levelling down but not partial levelling down.</p>
        <p>The paper recommends that robustness claims say three things: the hard wording improved, the gap narrowed, and the easy wording wasn&apos;t made worse. None of the three neural stages meets all three, which matches why none was adopted in <Link href="/research/gates-before-results">Gates Before Results</Link>.</p>
      </section>

      <section className="detail-section">
        <h2>What the paper does not claim</h2>
        <p>The twins test ten single-word substitutions from the same list that generated the benchmark&apos;s paraphrases, so lexicon expansion closes the gap by construction and is reported only as a check. Nothing here establishes robustness to rewordings outside those ten pairs. The canonical-side analysis was not preregistered, and the data is synthetic.</p>
      </section>

      <section className="detail-section">
        <h2>Cite</h2>
        <pre className="code-block"><code>{bibtex}</code></pre>
      </section>

      <div className="detail-callout">
        <b>Part of the Personal Search Agent Lab</b>
        <p>The twins are built from the benchmark described in <Link href="/research/synthetic-benchmark-audit">A Synthetic Personal-Search Benchmark That Publishes Its Own Audit</Link>. See the <Link href="/research/personal-search-lab">lab overview</Link>.</p>
      </div>
    </div>
  );
}
