import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";

/* Working paper landing page. All figures come from the paper (public/documents/gates-before-results.pdf)
   and its frozen evidence: github.com/Ahmedsebit/personal_search_agent_lab/tree/main/evidence. Keep them in sync. */

const PDF = "/documents/gates-before-results.pdf";
const EVIDENCE = "https://github.com/Ahmedsebit/personal_search_agent_lab/tree/main/evidence";
const LAB_REPO = "https://github.com/Ahmedsebit/personal_search_agent_lab";
const DOI = "10.5281/zenodo.25783496";
const DOI_URL = `https://doi.org/${DOI}`;

export const metadata: Metadata = {
  title: "Gates Before Results — Working paper",
  description: "Machine-checkable adoption verdicts for preregistered retrieval experiments: nine experiments on a synthetic personal-email benchmark, seven verdicts, and no later stage adopted.",
};

const stats = [
  { value: "9", label: "sequential experiments, each with its gates frozen before any run" },
  { value: "7", label: "explicit verdicts, from ADOPT_CANDIDATE to HOLD_COST_UNVERIFIED" },
  { value: "0", label: "stages adopted after the E002b control, though most raised the mean" },
  { value: "5 of 8", label: "later arms flagged by a single protected query" },
];

const rows: [string, string, string][] = [
  ["E001", "BM25 baseline: NDCG@10 0.596", "Baseline"],
  ["E002", "Query normalisation: +0.011 overall (CI −0.004 to +0.029), two hidden regressions", "Passed its gates; superseded"],
  ["E002b", "Context-aware fix, preregistered as a new experiment: +0.016 cumulative (CI +0.004 to +0.032)", "Retained control"],
  ["E003", "Field and recency scoring: each arm improved its target cohort", "Not adopted: guardrails failed"],
  ["E004", "Fixed synonym lexicon: +0.322, but the lexicon is the benchmark's own (an oracle). Cost later verified on an idle machine", "Not adopted: oracle"],
  ["E005", "Structured search on metadata-derived labels with no human audit", "Not evaluable"],
  ["E006", "Dense retrieval: +0.048 overall", "Not adopted: guardrails failed"],
  ["E007", "Hybrid (rank fusion): +0.116 overall, but canonical queries −0.079", "Not adopted: guardrails failed"],
  ["E008", "Cross-encoder reranking: +0.119 overall; p95 691 ms against a 600 ms budget", "Not adopted: one protected query"],
];

const bibtex = `@misc{sebit2026gates,
  title  = {Gates Before Results: Machine-Checkable Adoption Verdicts
            for Preregistered Retrieval Experiments},
  author = {Sebit, Ahmed Yusuf},
  year   = {2026},
  note   = {Working paper},
  url    = {https://ahmedsebit.github.io/research/gates-before-results/}
}`;

export default function GatesBeforeResultsPage() {
  return (
    <div className="container content-page detail-page arch-page">
      <Link href="/research" className="back-link">← Research</Link>
      <span className="eyebrow">WORKING PAPER / INFORMATION RETRIEVAL</span>
      <h1>Gates Before<br /><em>Results.</em></h1>
      <p className="page-lede">Machine-checkable adoption verdicts for preregistered retrieval experiments. Before each experiment, the hypotheses, query cohorts and pass marks are frozen as data, and a small, tested engine (not the author) decides whether a change is adopted.</p>
      <span className="status-label">Working paper · December 2026 · sole author · synthetic data · not peer reviewed</span>

      <div className="detail-meta">
        <div><small>AUTHOR</small><b>Ahmed Yusuf Sebit · independent research</b></div>
        <div><small>BENCHMARK</small><b>Synthetic personal email: 2,000 messages, 200 queries, 8 scenarios</b></div>
        <div><small>STAGES JUDGED</small><b>BM25 · query normalisation · field and recency scoring · synonyms · dense · hybrid · cross-encoder</b></div>
        <div><small>EVIDENCE</small><b>Frozen run with per-query outputs, gate reports, logs and hashes, archived on Zenodo: <a href={DOI_URL} target="_blank" rel="noreferrer">doi:{DOI}</a></b></div>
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
        <h2>The problem</h2>
        <p>Retrieval changes are usually kept because one aggregate score went up, a judgement made after the numbers are visible and often by the person who built the change. That leaves every choice open after the fact: which cohort to highlight, which regression to call noise, and whether the extra milliseconds are acceptable.</p>
        <p>The paper makes the decision before the result. Each experiment has a small gate file. An engine evaluates it on paired control and treatment runs and returns one verdict from a closed set, so what was promised and what was checked can&apos;t drift apart.</p>
      </section>

      <section className="detail-section">
        <h2>The method</h2>
        <ul>
          <li><b>Gate kinds:</b> targeted improvement, cohort guardrails (fixed 0.01 tolerance), exact invariance, per-query protection, a de-duplication fragility check, paraphrase-family robustness, and two cost gates.</li>
          <li><b>Seven verdicts</b> that keep apart &quot;did not help&quot;, &quot;broke something&quot;, &quot;cannot be measured&quot; and &quot;too expensive&quot;.</li>
          <li><b>Quality first, cost second.</b> Cost gates, a p95 latency budget and a minimum gain per 100 ms of median latency, are only consulted after every quality gate passes. They can hold back a good change but never rescue a bad one.</li>
          <li><b>New ID on change.</b> Any fix after a result is a new, separately preregistered experiment. Amendments may only add gates, and only before the affected runs.</li>
          <li><b>Test the engine too.</b> End-to-end tests on toy data found two defects in the verdict logic before any real run, one of which would have adopted a change whose improvement was never measured.</li>
        </ul>
      </section>

      <section className="detail-section">
        <h2>What happened</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>ID</th><th>Stage and result (ΔNDCG@10)</th><th>Verdict</th></tr></thead>
            <tbody>{rows.map(([id, what, v]) => <tr key={id}><td className="mono">{id}</td><td>{what}</td><td>{v}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="detail-section">
        <h2>One query, five verdicts</h2>
        <p>Query normalisation (E002) passed all four of its gates. Its per-query report still showed two regressions: in &quot;emails from Fatima Ali&quot; and &quot;rollout from Fatima Ali&quot;, an alias rule for &quot;Ali&quot; rewrote part of a full name as a different sender&apos;s nickname. The fix became its own experiment, and both queries became a standing per-query guardrail.</p>
        <p>&quot;Rollout from Fatima Ali&quot; combines a sender with a reworded topic, exactly where every later stage struggled. It fell to zero under field weighting, dense retrieval and the hybrid, and contributed to five of the six guardrail failures. The hardest case is the cross-encoder: it improved every protected cohort and the overall mean by 0.119, and was rejected because that one query lost 0.035. The paper argues this is a value judgement that should be stated openly, and that changing it needs a new preregistration, not a re-reading of the old one.</p>
      </section>

      <section className="detail-section">
        <h2>What the paper does not claim</h2>
        <p>The benchmark is synthetic, its relevance judgements were written with the generator, and no human relevance labels exist yet. All experiments were designed and run by one person. Timing was recorded on a shared machine and is observational. The synonym lexicon in E004 is the same list that generated the benchmark&apos;s paraphrases, so its gain measures the designed gap, not the value of synonyms on real queries.</p>
      </section>

      <section className="detail-section">
        <h2>Cite</h2>
        <pre className="code-block"><code>{bibtex}</code></pre>
        <p>To cite the code and evidence specifically, use the Zenodo record: <a href={DOI_URL} target="_blank" rel="noreferrer">doi:{DOI}</a>.</p>
      </section>

      <div className="detail-callout">
        <b>Part of the Personal Search Agent Lab</b>
        <p>The paper reports E001 to E008 from the <Link href="/research/personal-search-lab">Personal Search Agent Lab</Link>. The code is on <a href={LAB_REPO} target="_blank" rel="noreferrer">GitHub</a>, with the evidence run that every number comes from.</p>
      </div>
    </div>
  );
}
