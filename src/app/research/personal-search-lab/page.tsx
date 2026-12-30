import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* Sources: the working paper Gates Before Results (/research/gates-before-results) and the evidence run
   run-20261127-115610 in github.com/Ahmedsebit/personal_search_agent_lab/tree/main/evidence. Keep figures in sync. */

const LAB_REPO = "https://github.com/Ahmedsebit/personal_search_agent_lab";
const MINI_REPO = "https://github.com/Ahmedsebit/search_agent_mini_projects";

export const metadata: Metadata = {
  title: "Personal Search Agent Lab",
  description: "Preregistered retrieval experiments on a synthetic personal-email benchmark: acceptance gates frozen before results, machine-checkable verdicts, and honest negative results across lexical, dense, hybrid and cross-encoder search.",
};

const stats = [
  { value: "11", label: "experiments, each with hypotheses and gates frozen before any run" },
  { value: "7", label: "machine-checkable verdicts, from ADOPT_CANDIDATE to NOT_EVALUABLE" },
  { value: "0", label: "stages silently adopted. Every change had to clear its gates" },
  { value: "1", label: "working paper published with its full evidence; more in draft" },
];

type Verdict = "retained" | "superseded" | "adopt" | "hold" | "fail" | "na" | "proto";
const verdictLabel: Record<Verdict, string> = {
  retained: "Retained", superseded: "Superseded", adopt: "Adopt candidate", hold: "Held", fail: "Not adopted", na: "Not evaluable", proto: "Prototype",
};

const experiments: { id: string; technique: string; verdict: Verdict; result: string }[] = [
  { id: "E001", technique: "BM25 baseline", verdict: "retained", result: "NDCG@10 0.596, Recall@50 0.688. Reproduced exactly." },
  { id: "E002", technique: "Query normalisation (aliases, initials, hyphens)", verdict: "superseded", result: "Passed its four gates: +0.220 NDCG@10 on alias queries. But the overall gain was +0.011 with a CI that includes zero (−0.004 to +0.029), and it caused two regressions where a surname was treated as an alias, so a separately registered fix followed." },
  { id: "E002b", technique: "Context-aware normalisation, protected name spans", verdict: "retained", result: "Both regressions removed; cumulative +0.016 (CI +0.004 to +0.032), with 171 untargeted queries exactly unchanged. The retained control." },
  { id: "E003", technique: "Field weighting and explicit recency", verdict: "fail", result: "Targeted effects were positive and the combined arm gained +0.033 overall, but it lost 0.050 on mixed queries: guardrail failure." },
  { id: "E004", technique: "Controlled synonym expansion", verdict: "hold", result: "Engine verdict ADOPT_CANDIDATE, recorded as HOLD_COST_UNVERIFIED because the idle-machine timing condition wasn't met." },
  { id: "E005", technique: "Structured filters (sender, subject, dates)", verdict: "na", result: "NOT_EVALUABLE: no human labels, and recipient queries had zero eligible candidates." },
  { id: "E006", technique: "Dense retrieval (MiniLM, exact cosine)", verdict: "fail", result: "Narrowed the wording gap (mean twin gap 0.157), but person queries fell 0.059 and a protected query dropped to zero: guardrail failure." },
  { id: "E007", technique: "Hybrid lexical + dense, reciprocal-rank fusion", verdict: "fail", result: "Paraphrased queries rose from 0.244 to 0.624 NDCG@10, but canonical queries fell from 0.908 to 0.873: guardrail failure." },
  { id: "E008", technique: "Cross-encoder reranking", verdict: "fail", result: "+0.119 NDCG@10 overall and every protected cohort improved, but one protected query lost 0.035: guardrail failure. Observed p95 (691 ms) also exceeded its 600 ms budget." },
  { id: "E009", technique: "Extractive answers + layered judges", verdict: "fail", result: "JUDGES_NOT_VALIDATED: 19.4% of clean answers held back (30/155), above the 10% limit. All 677 planted failures caught, which only shows self-consistency." },
  { id: "E010–E011", technique: "Proactive attention, community alerts", verdict: "proto", result: "Early prototypes for proactive search (study design E012). Not study results." },
];

const papers = [
  ["A", "Preregistered Lexical Baselines for Personal Email Search", "What normalisation and field/temporal signals actually buy."],
  ["B", "Gates Before Results", "Preregistration and machine-checkable adoption verdicts for retrieval experiments."],
  ["C", "Quality per Millisecond", "Cost-aware gates for adopting hybrid and neural retrieval."],
  ["D", "Paraphrase Twins", "Measuring lexical and neural robustness to rewording."],
  ["E", "When Can You Trust Silver Labels?", "Per-scenario agreement gates, and LLM judges with shared analysis."],
  ["F", "Layered Judges for Grounded Answers", "Cheap, auditable checks for safe, cited answers over email."],
  ["G", "A Synthetic Personal-Search Benchmark", "A benchmark that publishes its own coverage audit."],
];

const findings = [
  { title: "Aggregate scores hide what matters", why: "A coverage audit found that 80 of the 83 queries scoring below 0.5 NDCG@10 fail on vocabulary mismatch, not on field or time handling. That bounded what E003 could ever achieve before it ran, and showed that per-cohort gates catch effects an overall mean washes out." },
  { title: "Wording, not ranking, is the bottleneck", why: "Under a strong lexical control, queries using a paraphrased topic term score 0.242 NDCG@10, against 0.931 for the canonical term, and all 28 zero-scoring queries are paraphrases. Paraphrase twins (117 families sharing the same relevance judgements) measure that gap directly." },
  { title: "Neural stages help paraphrases but hurt what already worked", why: "Dense and hybrid retrieval more than doubled the paraphrase-side score, but regressed canonical queries. With a fixed 0.01 guardrail tolerance they weren't adopted. A mean-only evaluation would likely have shipped them." },
  { title: "Self-consistency is not validation", why: "Planted failures written alongside the judges are close to unit tests: catching all 677 says the judges do what they were written to do. Adoption rests on real-answer citation precision and human agreement, both kept as separate gates." },
  { title: "Silver labels must earn their place", why: "Generated labels are admitted one scenario at a time, only after a blind human audit (≥30 pairs, Cohen's κ ≥ 0.60, silver precision ≥ 0.80). Until then, gates on that scenario are NOT_EVALUABLE rather than quietly passing." },
];

function VerdictTag({ v }: { v: Verdict }) {
  return <span className={`verdict verdict-${v}`}>{verdictLabel[v]}</span>;
}

export default function PersonalSearchLabPage() {
  return (
    <div className="container content-page detail-page arch-page">
      <Link href="/research" className="back-link">← Research</Link>
      <span className="eyebrow">RESEARCH PROGRAMME / INFORMATION RETRIEVAL</span>
      <h1>Personal Search<br /><em>Agent Lab.</em></h1>
      <p className="page-lede">Can small changes to a personal email search engine be evaluated honestly? Every experiment here fixes its hypotheses, query cohorts and acceptance gates before it runs, and a small engine, not the author, decides whether a change is adopted.</p>
      <span className="status-label">Independent research · 1 working paper published · synthetic data · human audits pending</span>

      <div className="detail-meta">
        <div><small>ROLE</small><b>Researcher and engineer · sole author</b></div>
        <div><small>BENCHMARK</small><b>Synthetic personal email: 2,000 messages, 200 queries, 8 scenarios (v3: 155 unique gold queries)</b></div>
        <div><small>METHODS</small><b>Preregistration · Adoption gates · Paraphrase twins · Bootstrap CIs · Layered judges</b></div>
        <div><small>STACK</small><b>Python · BM25 · MiniLM embeddings · Reciprocal-rank fusion · Cross-encoder reranking</b></div>
      </div>

      <div className="repo-links">
        <a href={LAB_REPO} target="_blank" rel="noreferrer" className="button button-dark">The lab: experiments <ArrowUpRight size={16} /></a>
        <Link href="/research/gates-before-results" className="button button-quiet">The paper: Gates Before Results <ArrowUpRight size={16} /></Link>
        <a href={MINI_REPO} target="_blank" rel="noreferrer" className="button button-quiet">Mini-projects: E001–E011 rebuilt <ArrowUpRight size={16} /></a>
      </div>

      <div className="stat-grid">
        {stats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
      </div>

      <section className="detail-section">
        <h2>Why this exists</h2>
        <p>Retrieval changes are usually kept on the strength of one aggregate score, a judgement made after the numbers are visible, often by the person who built the change. Personal email makes this worse: real mailboxes can&apos;t be shared, so most claims can&apos;t be checked by anyone else.</p>
        <p>This programme takes the opposite approach. It uses a fully synthetic benchmark that anyone can rerun, and it moves every adoption decision before the result. The programme has three parts: <b>the lab</b> runs the experiments, <b>the mini-projects</b> rebuild each technique small enough to copy and transfer, and <b>proactive search</b> (E012, in design) asks what to surface for someone who hasn&apos;t asked anything yet.</p>
      </section>

      <section className="detail-section">
        <h2>The method: gates before results</h2>
        <ul>
          <li><b>Frozen in advance, as data:</b> hypotheses, cohorts, parameters and gates: targeted improvement, guardrails with a fixed 0.01 tolerance, de-duplication, paraphrase robustness, and latency cost.</li>
          <li><b>Seven explicit verdicts:</b> <code>ADOPT_CANDIDATE</code>, <code>NOT_ADOPTED_FRAGILE</code>, <code>NOT_ADOPTED_GUARDRAIL_FAILURE</code>, <code>NULL_RESULT</code>, <code>NOT_EVALUABLE</code>, <code>HOLD_COST</code>, <code>HOLD_COST_UNVERIFIED</code>.</li>
          <li><b>Validity before verdict:</b> an experiment the benchmark can&apos;t measure is <code>NOT_EVALUABLE</code>, not failed and not passed.</li>
          <li><b>Cost gates can only hold, never adopt.</b> Per-stage p95 budgets (150 ms dense, 200 ms fusion, 600 ms cross-encoder) are never loosened after the fact. A near miss means a new, cheaper experiment.</li>
          <li><b>Any change after a result needs a new experiment ID</b> (E002 → E002b). Inputs are hashed; the evidence run is frozen.</li>
        </ul>
      </section>

      <section className="detail-section">
        <h2>Experiments and verdicts</h2>
        <p>From the frozen evidence run of 27 November 2026. The retained retrieval control is E002b.</p>
        <div className="table-wrap">
          <table className="data-table exp-table">
            <thead><tr><th>ID</th><th>Technique</th><th>Verdict</th><th>What happened</th></tr></thead>
            <tbody>
              {experiments.map((e) => (
                <tr key={e.id}><td className="mono">{e.id}</td><td>{e.technique}</td><td><VerdictTag v={e.verdict} /></td><td>{e.result}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="detail-section">
        <h2>What I learned</h2>
        <ol className="decision-list">
          {findings.map((f, i) => (
            <li key={f.title}><span className="mono">{String(i + 1).padStart(2, "0")}</span><div><b>{f.title}</b><p>{f.why}</p></div></li>
          ))}
        </ol>
      </section>

      <section className="detail-section">
        <h2>The mini-projects: rebuild, don&apos;t copy</h2>
        <p>Each technique is also rebuilt as a small, independent Python project with its own data, CLI and tests, and transferred to a different domain. Examples: BM25 to engineering docs, protected name spans to CRM search, reciprocal-rank fusion to API troubleshooting guides, cross-encoder reranking to policy search, and layered judges to a grounded knowledge-base assistant. CI runs every project&apos;s tests on Ubuntu and Windows. These are teaching rebuilds, not evidence of adoption.</p>
        <a className="text-link" href={MINI_REPO} target="_blank" rel="noreferrer">Browse E001–E011 on GitHub <ArrowUpRight size={15} /></a>
      </section>

      <section className="detail-section">
        <h2>Papers</h2>
        <p><b><Link href="/research/gates-before-results">Gates Before Results</Link></b> is out as a working paper, with the full evidence run public on GitHub. It merges drafts A, B and C below and reports E001 to E008. The remaining drafts are still in progress, all written from the same frozen evidence run.</p>
        <ul className="paper-list">
          {papers.map(([k, t, d]) => <li key={k}><span className="mono">{k}</span><div><b>{t}</b><p>{d}</p></div></li>)}
        </ul>
      </section>

      <section className="detail-section">
        <h2>Limitations and what&apos;s next</h2>
        <p>All data is synthetic, and no human judgements have been fabricated. Results describe this benchmark, not real mailboxes. Timing is observational: the machine wasn&apos;t verified idle. The paraphrase twins come from the same ten-pair lexicon the expansion stage uses, so that stage has an oracle advantage.</p>
        <ul>
          <li>Blind human grading: 190 + 134 relevance pairs and 40 answers, before any silver scenario or the E009 judges can be validated.</li>
          <li>An independent paraphrase set (U1b), written or validated by people, as the real robustness test.</li>
          <li>A controlled, idle-machine timing replication; any cheaper reranker (e.g. E008b) under its own registration.</li>
          <li>E012: a preregistered study of proactive search.</li>
        </ul>
      </section>

      <div className="detail-callout">
        <b>How this connects to my other work</b>
        <p>The same principles run through my <Link href="/engineering/cost-efficient-judge">published LLM-as-a-Judge framework</Link>: decisions made by explicit gates rather than a single score, cheap checks before expensive ones, and a clear line between self-consistency and real validation. The lab tests them in the open, on data anyone can rerun.</p>
      </div>
    </div>
  );
}
