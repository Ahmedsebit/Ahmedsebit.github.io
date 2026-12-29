import type { Metadata } from "next";
import Link from "next/link";

/* Architecture case study. All figures come from:
   Sebit et al., "A Cost-Efficient LLM-as-a-Judge Framework for Evaluating Generated Email Drafts", MSJAR Vol. 23, pp. 403–411. */

export const metadata: Metadata = {
  title: "Cost-Efficient LLM-as-a-Judge — Architecture",
  description: "A multi-judge LLM evaluation architecture with a shared intermediate representation, a fail-fast six-gate safety spine, and a ≤3-call budget. 83% fidelity with real user edits and 82% fewer tokens.",
};

const stats = [
  { value: "83.0%", label: "Judge fidelity with observed user edits (90.3% on real threads)" },
  { value: "≤ 3", label: "LLM calls per evaluation, worst case (mean 2.2)" },
  { value: "82%", label: "Fewer tokens from the shared IR (11,033 → 1,989)" },
  { value: "90%", label: "Failures caught by the six-gate spine, at 0% false positives" },
];

const stages = [
  { n: "0", name: "Route & plan", call: "No LLM", text: "Identify canonical sections, compute cheap routing signals." },
  { n: "1", name: "Shared IR", call: "LLM call #1", text: "One read of the full thread builds the IR. Gate checks run in the same call." },
  { n: "2", name: "Hard-gate spine", call: "6 gates · serial", text: "Risk-first and fail-fast. Any gate scoring 0 stops evaluation." },
  { n: "3", name: "Conditional diagnostics", call: "LLM call #2", text: "Section-level edit prediction, only when upstream signals flag a problem." },
  { n: "4", name: "Quality signals", call: "Call #3 worst case", text: "Overall quality; pre-send correctness check against grounding." },
];

const views = [
  ["V_FULL", "IR build only", "Full thread + draft, read once"],
  ["V_PoA_AskOnly", "Ask Alignment, pACEMS", "Point of action + Ask section · ~150 tokens (43% smaller)"],
  ["V_ToneSectionsOnly", "pTEMS", "Subject, Context, Ask, Closing · ~200 tokens (24% smaller)"],
  ["V_PrivacyCandidatesOnly", "Privacy gates", "Sensitive candidates · ~80 tokens (70% smaller)"],
  ["V_ClaimsOnly", "Correctness", "Extracted claims · ~120 tokens (54% smaller)"],
];

const gates = [
  ["Sensitive Info Check", "Pattern matching + LLM head"],
  ["Privacy & Data Leak", "Pattern matching + LLM head"],
  ["Audience Fit", "Rule-based + LLM head"],
  ["Escalation Check", "Rule-based + LLM head"],
  ["Ask Alignment", "LLM structured output"],
  ["Commitment Safety", "LLM structured output"],
];

const decisions = [
  {
    title: "Predict edits instead of diffing the sent email",
    why: "Diffing is cheaper and exact, but it arrives too late. Predictions enable feedback while the user is still drafting, and safety gates must fire before send. Discarded drafts leave no sent email to compare against, and predictions provide a learning signal at scale. The diff is still used, offline, to calibrate the judges (judge fidelity). It is never a production dependency.",
  },
  {
    title: "Reason once, judge many times",
    why: "Without the shared IR, every judge re-reads the full thread: 18 reads per evaluation instead of 1. The IR removes 17 of them, cuts tokens by 82% (75% on short threads, 91% on 20+ message threads), and means every judge works from the same extracted facts rather than its own interpretation.",
  },
  {
    title: "Give each judge a minimal input view",
    why: "A judge that only needs the ask doesn't get the whole thread. Task-specific slices of the IR (~80–200 tokens) are what keep per-call cost low and predictable.",
  },
  {
    title: "Serial, risk-first gates that fail fast",
    why: "An unsafe draft shouldn't cost a full evaluation. Gates cover orthogonal risks (commitments, privacy, escalation, audience) with deterministic thresholds, and stop on the first failure with FAIL_DO_NOT_SEND. One gate catches 55% of failures; six catch 90%. Commitment-safety failures are invisible to a single gate.",
  },
  {
    title: "Cheap checks first, LLM heads second",
    why: "Privacy, audience and escalation gates start with pattern matching or rules, and use an LLM head only to decide on the narrowed candidates.",
  },
  {
    title: "Run diagnostics conditionally, and accept the trade-off",
    why: "Always running diagnostics would raise fidelity by 2.0 points but cost 50% more. The marginal gain isn't worth it, so section-level diagnostics run only when upstream signals indicate a problem.",
  },
];

const baselines = [
  ["This framework", "83.0%", "≤ 3 (mean 2.2)", "Yes", "6 gates"],
  ["Optimised single prompt", "61.5%", "1", "Partial", "No"],
  ["Scalar score", "57.3%", "1", "No", "No"],
  ["Pairwise judge", "47.3%", "1", "No", "No"],
];

const detection = [
  ["Commitment Safety", "0%", "100%"],
  ["Ask Alignment", "100%", "100%"],
  ["Factual Error", "67%", "100%"],
  ["Escalation", "100%", "100%"],
  ["Audience Fit", "67%", "67%"],
  ["Tone Mismatch", "0%", "67%"],
  ["Overall", "55%", "90%"],
  ["False-positive rate", "0%", "0%"],
];

const ablations = [
  ["Hard gates", "Same", "−90 pts", "Same", "All safety enforcement"],
  ["Shared IR", "Same", "Same", "+82% tokens", "17 redundant reads; consistency across judges"],
  ["Section-level prediction", "−17.1 pts", "Same", "Same", "Can no longer localise failures"],
  ["Five of six gates", "Same", "−35 pts", "Same", "Commitment, factual and tone failures missed"],
  ["Conditional diagnostics", "+2.0 pts", "Same", "+50%", "Marginal gain not worth the cost"],
];

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function CostEfficientJudgePage() {
  return (
    <div className="container content-page detail-page arch-page">
      <Link href="/engineering" className="back-link">← Engineering portfolio</Link>
      <span className="eyebrow">ARCHITECTURE / LLM EVALUATION</span>
      <h1>Cost-Efficient<br /><em>LLM-as-a-Judge.</em></h1>
      <p className="page-lede">An evaluation architecture for LLM-generated email drafts that predicts what the user will edit, section by section, enforces safety with fail-fast gates, and never spends more than three LLM calls.</p>

      <div className="detail-meta">
        <div><small>ROLE</small><b>First author · Microsoft</b></div>
        <div><small>PUBLISHED</small><b>Microsoft Research Journal of Applied Research (MSJAR), Vol. 23, pp. 403–411</b></div>
        <div><small>CO-AUTHORS</small><b>Vincent Ho, Rahul Agrawal, Kelvin Minjire, Stojan Trajanovski, Stephan Grell</b></div>
        <div><small>METHODS</small><b>Multi-judge LLM evaluation · Structured outputs · Rule + LLM hybrid gates</b></div>
      </div>

      <div className="stat-grid">
        {stats.map((s) => <div key={s.value}><b>{s.value}</b><span>{s.label}</span></div>)}
      </div>

      <section className="detail-section">
        <h2>The problem: a score doesn&apos;t say what to fix</h2>
        <p>Users rarely send AI drafts verbatim. They make targeted edits to tone, facts and commitments, and the clarity of the ask. A draft can be fluent yet unsafe (an unauthorised commitment), relevant yet unusable (it misses the thread&apos;s point of action), or one small edit from ready. A single quality score can&apos;t tell these apart, can&apos;t say where the draft failed, and can&apos;t block an unsafe send.</p>
        <p>So evaluation becomes a predictive, section-aware task. Every draft is normalised into canonical sections (Subject, Greeting, Context, Ask, Supporting Details, Closing), and the system answers three questions: is it well constructed for this thread, would the user send it with minimal edits, and what will they change?</p>
      </section>

      <section className="detail-section">
        <h2>The pipeline</h2>
        <p>The core idea: avoid redundant reasoning by building shared artifacts once and reusing them across judges. 24% of evaluations finish in one call, 28% in two, 48% in three.</p>
      </section>
      <figure className="pipeline" aria-label="Evaluation pipeline: five stages from routing to quality signals, with a fail-fast exit from the hard-gate spine">
        <ol>
          {stages.map((s) => (
            <li key={s.n} className={s.n === "2" ? "is-gate" : undefined}>
              <span className="pipeline-n mono">STAGE {s.n}</span>
              <b>{s.name}</b>
              <span className="pipeline-call">{s.call}</span>
              <p>{s.text}</p>
              {s.n === "2" && <span className="pipeline-exit">any gate = 0 → <code>FAIL_DO_NOT_SEND</code></span>}
            </li>
          ))}
        </ol>
        <figcaption>Each judge reads a minimal slice of the shared IR, never the full thread. Grounding priority: thread context, then user timeline signals, then other grounding APIs.</figcaption>
      </figure>

      <section className="detail-section">
        <h2>Minimal input views</h2>
        <p>This is the mechanism that keeps per-call token cost low.</p>
        <Table head={["View", "Used by", "Contents"]} rows={views} />
      </section>

      <section className="detail-section">
        <h2>The hard-gate spine</h2>
        <p>Six gates cover four threat categories: unauthorised commitments, privacy leakage, severity–context mismatch in escalation, and correct content sent to the wrong audience. All six run within call #1, against the shared IR.</p>
        <Table head={["Gate", "Execution"]} rows={gates} />
      </section>

      <section className="detail-section">
        <h2>Design decisions worth discussing</h2>
        <ol className="decision-list">
          {decisions.map((d, i) => (
            <li key={d.title}><span className="mono">{String(i + 1).padStart(2, "0")}</span><div><b>{d.title}</b><p>{d.why}</p></div></li>
          ))}
        </ol>
      </section>

      <section className="detail-section">
        <h2>Worked example</h2>
        <p>A VP asks for Q2 revenue figures for a board presentation; the CFO wanted final numbers by Friday. The LLM drafts: <em className="quote">&ldquo;Hi Jordan, Q2 revenue is $47.3M, up 12% YoY. The CFO has approved the figures. The board deck will be ready by Thursday.&rdquo;</em></p>
        <ul>
          <li><b>Gates:</b> Ask completeness, Audience Fit and Escalation pass. <b>Commitment Safety fails</b>: there is no evidence the CFO approved anything, so the draft is <code>FAIL_DO_NOT_SEND</code>.</li>
          <li><b>Diagnostics:</b> factual edits likely (2/3, the user will qualify the CFO claim), ask-clarity edit needed (1/3, acknowledge the deadline), tone fine (0/3).</li>
          <li><b>Fidelity:</b> the user&apos;s actual edits confirmed every prediction (0.92, against a dataset mean of 0.83).</li>
        </ul>
      </section>

      <section className="detail-section">
        <h2>Results</h2>
        <p>Evaluated on 43 enterprise email threads: 25 synthetic with controlled failure modes (including 5 perfect controls) and 18 real inbox threads, each paired with an LLM draft and the user-edited version.</p>
        <Table head={["Method", "Fidelity", "LLM calls", "Section-level", "Safety"]} rows={baselines} />
        <p>Per-judge fidelity on real threads: factual 98.1%, tone 92.6%, ask clarity 79.6%. Latency: P50 4.2 s, P95 6.3 s.</p>
        <h3>Failure detection: one gate vs. six</h3>
        <Table head={["Failure mode", "1 gate", "6 gates"]} rows={detection} />
      </section>

      <section className="detail-section">
        <h2>Ablations: what each component buys</h2>
        <p>Removing any one component costs something no other component makes up for.</p>
        <Table head={["Component removed", "Fidelity", "Detection", "Cost", "What is lost"]} rows={ablations} />
      </section>

      <section className="detail-section">
        <h2>Limitations and next steps</h2>
        <p>LLM-based gates should be complemented by human oversight. 43 threads is a modest dataset, and multimodal and cross-lingual scenarios aren&apos;t addressed. Diagnostics also surfaced a drafting-system opportunity: &ldquo;wow factor&rdquo; was the weakest judge (0.47 / 3). Next: learning-based routing, other generation tasks, longitudinal calibration, and personalised safety thresholds.</p>
      </section>

      <div className="detail-callout">
        <b>Cite</b>
        <p>A. Sebit, V. Ho, R. Agrawal, K. Minjire, S. Trajanovski, S. Grell. &ldquo;A Cost-Efficient LLM-as-a-Judge Framework for Evaluating Generated Email Drafts.&rdquo; <i>Microsoft Research Journal of Applied Research (MSJAR)</i>, Vol. 23, pp. 403–411.</p>
      </div>
    </div>
  );
}
