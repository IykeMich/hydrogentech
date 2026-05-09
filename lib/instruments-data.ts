export type InstrumentSection = {
  heading: string;
  body: string[];
};

export type Instrument = {
  slug: string;
  code: string;
  name: string;
  version: string;
  status: "In production" | "Limited preview" | "Research preview";
  oneLiner: string;
  longSummary: string;
  sections: InstrumentSection[];
  specs: { label: string; value: string }[];
};

export const instruments: Instrument[] = [
  {
    slug: "halo",
    code: "P-01",
    name: "Halo",
    version: "v3.2",
    status: "In production",
    oneLiner: "Orchestration runtime for distributed services.",
    longSummary:
      "Halo is a typed, event-sourced runtime for orchestrating long-running operations across services. It treats every workflow as a first-class object — versioned, observable, and explainable end-to-end.",
    sections: [
      {
        heading: "What it is",
        body: [
          "Halo runs the long-lived processes that hold a system together — financial settlements, supply-chain flows, compliance pipelines. Each workflow is a versioned, declarative artefact; each step is an event with provenance.",
          "Operators see the whole system as a single map. Engineers extend it as a single language.",
        ],
      },
      {
        heading: "How it differs",
        body: [
          "Conventional orchestrators express workflows in code that is hard to inspect and harder to evolve. Halo separates the shape of the work from the implementation of any single step, so the system can be reasoned about independently of who wrote which adapter.",
          "Halo treats observability as primary, not as an export. Every state transition is queryable; every decision carries its evidence chain.",
        ],
      },
      {
        heading: "Where it runs",
        body: [
          "In production at four organisations, including the operator described in the Aurora engagement. Halo runs on the client's infrastructure; we do not require data to leave the perimeter.",
        ],
      },
    ],
    specs: [
      { label: "Runtime", value: "Typed, event-sourced" },
      { label: "Deployment", value: "Self-hosted" },
      { label: "Throughput", value: "Verified to 50k events/sec" },
      { label: "First production deploy", value: "2023" },
    ],
  },
  {
    slug: "codex",
    code: "P-02",
    name: "Codex",
    version: "v1.6",
    status: "In production",
    oneLiner: "Engineering knowledge & retrieval system.",
    longSummary:
      "Codex is an internal knowledge surface for engineering organisations. It treats code, decisions, and incidents as a single retrievable substrate — observed continuously, not indexed once.",
    sections: [
      {
        heading: "What it is",
        body: [
          "A retrieval and reasoning surface for engineers and engineering leaders. Codex holds the full living archive of an organisation's technical work — repositories, design documents, incident reviews, architectural decisions — and answers questions against it with citations.",
          "It does not replace the act of writing things down. It makes that act compound.",
        ],
      },
      {
        heading: "How it differs",
        body: [
          "Most internal AI tooling indexes documents once, then quietly drifts out of date. Codex observes the underlying systems continuously — pull requests, runbooks, postmortems — and treats freshness as a property of the index itself.",
          "Answers carry citation chains. Engineers can ask why a decision was made and arrive at the original document, not a paraphrase of it.",
        ],
      },
      {
        heading: "Where it runs",
        body: [
          "Deployed inside three engineering organisations. Codex respects existing access controls — no document is ever surfaced to a person who could not have read it directly.",
        ],
      },
    ],
    specs: [
      { label: "Retrieval", value: "Hybrid (semantic + lexical + structured)" },
      { label: "Index freshness", value: "Sub-minute" },
      { label: "Deployment", value: "Self-hosted" },
      { label: "Access model", value: "Existing IDP-aware" },
    ],
  },
  {
    slug: "foundry",
    code: "P-03",
    name: "Foundry",
    version: "v0.9 — preview",
    status: "Limited preview",
    oneLiner: "AI-assisted enterprise build tooling.",
    longSummary:
      "Foundry is a build system that understands organisational context. It pairs with engineering teams as a reasoning collaborator rather than a code-completion surface — proposing structure, surfacing precedent, and quietly carrying the parts of the work that compound.",
    sections: [
      {
        heading: "What it is",
        body: [
          "A development environment that understands not just the code but the organisation around it — its decisions, its conventions, its history. Foundry pairs with engineers when they begin work, when they make architectural choices, and when they review the work of others.",
          "It is not a code-completion product. It is a thinking partner with access to the organisation's memory.",
        ],
      },
      {
        heading: "How it differs",
        body: [
          "Foundry is opinionated about scope. It declines to act where evidence is thin, escalates where consequences are large, and gets out of the way where the engineer is fluent. The shape of its restraint is the product.",
          "It is built on the same observation infrastructure as Codex, which it treats as authoritative.",
        ],
      },
      {
        heading: "Where it runs",
        body: [
          "In limited preview with a small number of partner organisations. Production release is scheduled for late 2026.",
        ],
      },
    ],
    specs: [
      { label: "Status", value: "Limited preview" },
      { label: "Compatible IDEs", value: "VS Code, JetBrains" },
      { label: "Deployment", value: "Self-hosted" },
      { label: "GA target", value: "Q4 2026" },
    ],
  },
];

export function getInstrument(slug: string): Instrument | undefined {
  return instruments.find((i) => i.slug === slug);
}

export function getAllInstrumentSlugs(): string[] {
  return instruments.map((i) => i.slug);
}
