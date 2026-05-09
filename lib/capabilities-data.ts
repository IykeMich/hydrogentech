export type Capability = {
  slug: string;
  index: string;
  title: string;
  oneLiner: string;
  longSummary: string;
  methodology: string[];
  artefacts: string[];
  relatedWork: string[];
};

export const capabilities: Capability[] = [
  {
    slug: "intelligent-software-systems",
    index: "C-01",
    title: "Intelligent Software Systems",
    oneLiner:
      "Bespoke product engineering for systems with high integrity demands.",
    longSummary:
      "We design and build software for environments where correctness is not a feature but a precondition — financial controls, regulated workflows, operational cores. The work is patient, deeply structured, and produces systems that age well.",
    methodology: [
      "Eight-week structured discovery before the first line of code.",
      "Domain-driven decomposition with named, owned contracts.",
      "Property-based testing and observability designed in, never bolted on.",
      "A staged delivery rhythm tuned for the client's appetite for risk.",
    ],
    artefacts: [
      "Domain map and contract registry",
      "Architectural decision records",
      "Production-grade telemetry and SLOs",
    ],
    relatedWork: ["aurora", "strata"],
  },
  {
    slug: "applied-ai",
    index: "C-02",
    title: "Applied AI & Inference Engineering",
    oneLiner:
      "Production-grade language and reasoning systems built to be observed.",
    longSummary:
      "AI in production is a discipline distinct from AI in a notebook. Our work focuses on the surrounding system — retrieval, evaluation, observability, governance — that converts capable models into systems an organisation can trust.",
    methodology: [
      "Evaluation suites authored alongside domain experts before model selection.",
      "Retrieval architectures combining semantic, lexical, and structured signals.",
      "Prompt and tool registries with versioning, rollback, and audit.",
      "Model-agnostic platforms — frontier models are interchangeable, the system is not.",
    ],
    artefacts: [
      "Continuously running evaluation harness",
      "Citation-bearing answer surfaces",
      "Audit trail satisfying regulatory review",
    ],
    relatedWork: ["helion", "kepler"],
  },
  {
    slug: "enterprise-architecture",
    index: "C-03",
    title: "Enterprise Architecture",
    oneLiner: "Untangling and re-composing complex internal estates.",
    longSummary:
      "Most large organisations are quietly held together by the people who remember why something was wired the way it was. We work to make the architecture legible — to humans first, and then, by extension, to the machines that increasingly mediate it.",
    methodology: [
      "Existing-state mapping conducted as observation, not interview.",
      "Domain seams identified and named in collaboration with leadership.",
      "Migration plans staged so each step is independently valuable.",
      "Knowledge transfer treated as an engineering deliverable.",
    ],
    artefacts: [
      "Annotated current-state map",
      "Target-state architecture with rationale",
      "Migration plan with named owners",
    ],
    relatedWork: ["aurora", "strata"],
  },
  {
    slug: "cloud-infrastructure",
    index: "C-04",
    title: "Cloud Infrastructure & Platforms",
    oneLiner: "Internal platforms that give engineering teams leverage.",
    longSummary:
      "We build the substrate engineering organisations stand on — provisioning, observability, deployment, governance — designed as a coherent product rather than an accumulation of patterns.",
    methodology: [
      "Platform-as-product discipline: a roadmap, named users, and adoption metrics.",
      "Golden paths that are pleasant enough that teams choose them.",
      "Cost, security, and compliance modelled into the platform from day one.",
      "Operational runbooks treated as code.",
    ],
    artefacts: [
      "Platform self-service surfaces",
      "Tier-zero observability and alerting",
      "Cost-aware deployment pipelines",
    ],
    relatedWork: ["aurora", "kepler"],
  },
  {
    slug: "automation",
    index: "C-05",
    title: "Automation & Operational Systems",
    oneLiner: "The connective tissue between teams, software, and the real world.",
    longSummary:
      "Workflow engines, control planes, and machine-assisted operations — the systems that take the texture of how work actually happens and make it durable. Designed to support human judgement rather than displace it.",
    methodology: [
      "Long observation of how the work is done before it is encoded.",
      "Decisions treated as data; reasoning chains preserved and inspectable.",
      "Override pathways treated as first-class — every automation is reversible.",
      "Continuous calibration against operator-reported confidence.",
    ],
    artefacts: [
      "Reasoning runtime with decision provenance",
      "Operator-tuned interfaces",
      "Continuous improvement instrumentation",
    ],
    relatedWork: ["kepler", "aurora"],
  },
  {
    slug: "data-systems",
    index: "C-06",
    title: "Data Systems & Pipelines",
    oneLiner: "Data infrastructure designed to be trusted.",
    longSummary:
      "Lineage, quality, and semantic clarity treated as first-order concerns. We build data systems where the meaning of the data is visible alongside the data itself — and where every column has a name, an owner, and a contract.",
    methodology: [
      "Semantic models authored before pipelines are written.",
      "Column-level lineage and ownership tracked in code.",
      "Quality and freshness expressed as policy, not folklore.",
      "Analyst-grade interfaces decoupled from storage-grade plumbing.",
    ],
    artefacts: [
      "Typed semantic layer with metric registry",
      "Lineage and quality observability",
      "Policy-aware access controls",
    ],
    relatedWork: ["strata", "helion"],
  },
];

export function getCapability(slug: string): Capability | undefined {
  return capabilities.find((c) => c.slug === slug);
}
