export type WorkSection = {
  heading: string;
  body: string[];
};

export type WorkEntry = {
  slug: string;
  index: string;
  codename: string;
  client: string;
  year: string;
  sector: string;
  role: string[];
  summary: string;
  longSummary: string;
  sections: WorkSection[];
  outcomes: { label: string; value: string }[];
};

export const work: WorkEntry[] = [
  {
    slug: "aurora",
    index: "W-001",
    codename: "Aurora",
    client: "Global logistics operator",
    year: "2025",
    sector: "Logistics",
    role: ["Architecture", "Platform", "AI integration"],
    summary:
      "A supply-chain orchestration system replacing two decades of brittle integrations with a single coherent control plane.",
    longSummary:
      "Aurora is the operating layer for a global logistics company moving more than four billion units annually. We replaced a constellation of legacy schedulers, custom EDI adapters, and human-in-the-loop spreadsheets with a single composable orchestration system.",
    sections: [
      {
        heading: "Problem",
        body: [
          "The client operated across forty-eight countries on a system that had grown by accretion for nearly twenty years. No single team could describe end-to-end flow. Every regional change required eleven coordinating tickets and a window of tolerated downtime.",
          "The cost was not the software. The cost was the inability to think clearly about the business while the software dictated its own terms.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "We began by mapping the operational reality before touching code. Eight weeks of structured observation produced a domain map with clearly named seams — places where ownership and contracts had quietly diverged.",
          "From there we designed Aurora as a control plane over a small number of well-defined services, with the legacy systems retained as adapters until each could be retired without ceremony.",
        ],
      },
      {
        heading: "System",
        body: [
          "Aurora is a typed, event-sourced orchestration runtime with a declarative routing layer. AI-assisted exception handling reduces the volume of human intervention by an order of magnitude without removing human judgement from consequential decisions.",
          "Every state transition is observable, every decision traceable, every contract versioned. The system is designed to be inspected, not just operated.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Eighteen months after first deployment, Aurora moved more than 92% of flows that had previously required manual coordination. Mean time to introduce a new lane fell from six weeks to thirty hours.",
          "The work continues — but the operating company can, for the first time, describe its own system in a single sentence.",
        ],
      },
    ],
    outcomes: [
      { label: "Manual flow elimination", value: "92%" },
      { label: "New-lane provisioning", value: "6w → 30h" },
      { label: "Production incidents (Y/Y)", value: "−71%" },
    ],
  },
  {
    slug: "helion",
    index: "W-002",
    codename: "Helion",
    client: "Tier-1 investment bank",
    year: "2025",
    sector: "Capital markets",
    role: ["Applied AI", "Platform", "Evaluation"],
    summary:
      "A research-grade AI platform for an investment bank's global research desk — built to be observed, audited, and trusted.",
    longSummary:
      "Helion is the internal AI platform for the research division of a tier-1 investment bank. It serves analysts across rates, equities, and credit with retrieval, synthesis, and structured reasoning systems — under regulatory and reputational constraints that do not tolerate ambiguity.",
    sections: [
      {
        heading: "Problem",
        body: [
          "The client had run two years of pilots and accumulated thirty-seven internal LLM tools, none of which had passed compliance review. Every promising prototype died in the gap between research interest and production discipline.",
          "What was missing was not models. What was missing was infrastructure for trust.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "We built Helion as a platform whose primary product is observability — every retrieval, prompt, completion, and citation is captured, evaluated, and traceable to a source document. Models are interchangeable; the surrounding system is not.",
          "Evaluation was treated as a first-order engineering concern, not a checklist. Domain experts contributed to a continuously-running evaluation suite that any production change must clear before promotion.",
        ],
      },
      {
        heading: "System",
        body: [
          "A retrieval architecture with semantic, lexical, and structured signals; a prompt and tool registry with versioning and rollback; evaluation harnesses for grounding, factuality, and analyst alignment; and an audit surface that satisfied compliance from day one.",
          "The platform is model-agnostic by design. It has been migrated across three frontier models in production with zero downtime.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Helion now serves more than 2,400 analysts daily and is the only AI surface approved for production research output across the firm. Time-to-first-draft on standard reports has fallen by 64%. Hallucination rates on citation-bearing answers measure below 0.4% on the live evaluation suite.",
        ],
      },
    ],
    outcomes: [
      { label: "Daily analysts served", value: "2,400+" },
      { label: "Time-to-draft reduction", value: "−64%" },
      { label: "Citation hallucination rate", value: "<0.4%" },
    ],
  },
  {
    slug: "strata",
    index: "W-003",
    codename: "Strata",
    client: "Healthcare insurer",
    year: "2024 — 2025",
    sector: "Healthcare",
    role: ["Data systems", "Architecture", "Governance"],
    summary:
      "A data infrastructure rebuild for a national healthcare insurer — moving from data warehouses to a governed, semantic system of record.",
    longSummary:
      "Strata is the data system of record for a national healthcare insurer covering eighteen million lives. We replaced an opaque chain of warehouses and ETL accretions with a governed semantic layer that makes the meaning of the data visible alongside the data itself.",
    sections: [
      {
        heading: "Problem",
        body: [
          "The client had three competing definitions of 'active member' and seven of 'claim'. Every executive report carried an asterisk, and every analyst spent more time defending numbers than producing them.",
          "Below this was a stack of 4,000 dbt models nobody could fully describe.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "We treated semantics as architecture. The first deliverable was not a pipeline but a domain model — written in collaboration with actuarial, clinical, and regulatory leadership and ratified before any code was changed.",
          "Pipelines were then rebuilt against this model with lineage, tests, and ownership treated as non-optional.",
        ],
      },
      {
        heading: "System",
        body: [
          "Strata is a typed semantic layer over a curated lakehouse, with column-level lineage, a metric registry, and policy-aware access controls. Every dataset has a named owner and a published contract.",
          "Analysts work against the semantic layer, not the storage layer. The two evolve on different cadences.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Reporting reconciliation across the executive suite moved from 'roughly aligned' to 'identical to the cent'. Quarterly close shortened by eleven days. The number of analysts able to produce regulator-grade reports independently increased fourfold.",
        ],
      },
    ],
    outcomes: [
      { label: "Quarterly close", value: "−11 days" },
      { label: "Lives covered (governed)", value: "18M" },
      { label: "Independent analyst capacity", value: "×4" },
    ],
  },
  {
    slug: "kepler",
    index: "W-004",
    codename: "Kepler",
    client: "Continental utilities operator",
    year: "2024",
    sector: "Energy",
    role: ["Automation", "Platform", "Field systems"],
    summary:
      "An autonomous operations layer for a continental utilities operator — bringing structured intelligence to grid-edge decisions.",
    longSummary:
      "Kepler is the autonomous operations layer for a continental utilities operator running more than 110,000km of distribution network. It introduces structured machine reasoning into operational decisions previously made under time pressure with incomplete information.",
    sections: [
      {
        heading: "Problem",
        body: [
          "Operators were absorbing five times the alert volume of a decade prior with the same number of staff. Decisions were getting faster but no smarter; small misjudgements compounded into multi-hour outages.",
          "The brief was not 'replace the operators'. It was 'give them an instrument that thinks alongside them'.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "We composed a reasoning layer that consumed live telemetry, prior incidents, asset histories, and forecasted load. Its job was not to act — its job was to propose, with reasoning attached, and to get out of the way.",
          "The interface was designed for operators under stress: nothing flashy, nothing surprising, every recommendation accompanied by the path of evidence behind it.",
        ],
      },
      {
        heading: "System",
        body: [
          "An event-driven reasoning runtime; a structured model of the network and its assets; a retrieval system over historical incidents; and an interface tuned by long observation of how senior operators actually work.",
          "Every recommendation is tied to its evidence chain. Operators can dismiss any suggestion with one keystroke. The system learns from dismissals.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "Mean time to diagnose grid-edge faults fell by 47%. Operator-reported confidence (a tracked metric) rose to its highest level in a decade. The system has not replaced a single role; it has made existing roles measurably more capable.",
        ],
      },
    ],
    outcomes: [
      { label: "Time-to-diagnose", value: "−47%" },
      { label: "Network covered", value: "110,000 km" },
      { label: "Operator confidence", value: "10-yr high" },
    ],
  },
];

export function getWork(slug: string): WorkEntry | undefined {
  return work.find((w) => w.slug === slug);
}

export function getAllWorkSlugs(): string[] {
  return work.map((w) => w.slug);
}
