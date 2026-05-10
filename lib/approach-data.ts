export type Stage = {
  index: string;
  name: string;
  duration: string;
  oneLiner: string;
  body: string[];
  receive: string[];
  ask: string[];
};

export type Format = {
  code: string;
  name: string;
  duration: string;
  body: string;
};

export const stages: Stage[] = [
  {
    index: "S-01",
    name: "Discovery",
    duration: "≈ 8 weeks",
    oneLiner: "We map the system as it actually is.",
    body: [
      "Almost every engagement begins the same way: by refusing to begin. For the first eight weeks of any consequential engagement, we do not write code. We observe.",
      "We sit with the operators. We read the postmortems. We trace flows that no one in the room can describe end-to-end. The output of this phase is not a slide deck — it is a single, named, ratified picture of the system as it is, with the fictions removed.",
    ],
    receive: [
      "Annotated current-state map of the systems involved",
      "Decision register tracing key historical choices and their context",
      "Catalogue of named seams — places where ownership and contracts have quietly diverged",
    ],
    ask: [
      "Observation access — calendars, channels, repositories",
      "Two named contacts who can answer questions of fact",
      "A single hour of leadership attention each week",
    ],
  },
  {
    index: "S-02",
    name: "Architecture",
    duration: "≈ 4 – 6 weeks",
    oneLiner: "We compose the target system before we touch it.",
    body: [
      "From the discovery picture, we design the system that ought to exist — the contracts, ownership, sequencing, and seams. This is the most carefully written document of the engagement, and the one that will be referenced for years.",
      "Architecture is treated as composition, not invention. We are looking for the shape that lets the organisation move clearly, not the shape that is most clever.",
    ],
    receive: [
      "Target architecture document with rationale",
      "Domain contracts and ownership map",
      "Migration plan — staged so each step is independently valuable",
      "Risk register with named mitigations",
    ],
    ask: [
      "Leadership ratification of the architecture before build begins",
      "A standing fortnightly architecture review for the build phase",
    ],
  },
  {
    index: "S-03",
    name: "Build",
    duration: "≈ 3 – 18 months",
    oneLiner: "The work itself.",
    body: [
      "Build is the longest phase of the engagement and, paradoxically, the least interesting to describe in advance. The shape of the work is determined by the architecture; what changes in build is the texture — the cadence, the surprises, the quiet adjustments.",
      "We work alongside our clients' engineers, not adjacent to them. Every line we write is paired with at least one of their engineers, and every architectural decision is recorded as it is made. The system that emerges is not ours; it is theirs from the first commit.",
    ],
    receive: [
      "Production-grade systems with telemetry and SLOs designed in, not bolted on",
      "Architectural decision records (ADRs) for every consequential choice",
      "Paired engineering throughout — no silent handover at the end",
      "Continuous risk and runway visibility",
    ],
    ask: [
      "A single decision-maker on the client side with the authority to redirect",
      "A fortnightly review with the named architecture group",
      "Honesty about constraints we have not yet been told about",
    ],
  },
  {
    index: "S-04",
    name: "Handover",
    duration: "≈ 2 – 4 weeks",
    oneLiner: "We engineer the conditions for our absence.",
    body: [
      "An engagement is not finished when the system goes live; it is finished when the client team can operate, evolve, and explain it without us. Handover is where we earn the right to leave.",
      "We do not believe in long tails of paid retention masquerading as support. If we have done the work well, our absence should feel ordinary.",
    ],
    receive: [
      "Runbooks and operational documentation tested by the receiving team",
      "Training sessions tailored to engineers, operators, and leadership respectively",
      "On-call and incident response handoff",
      "A 30/60/90-day review window built into the contract",
    ],
    ask: [
      "Named successors for each major area of the system",
      "Time on the receiving team's calendar to learn deeply, not just to receive",
    ],
  },
];

export const formats: Format[] = [
  {
    code: "F-01",
    name: "Embedded studio",
    duration: "6 – 24 months",
    body: "Our default and most consequential format. A multidisciplinary team works alongside yours through all four stages, on a single mandate of strategic importance.",
  },
  {
    code: "F-02",
    name: "Capability sprint",
    duration: "8 – 12 weeks",
    body: "A focused engagement on a well-defined capability — an evaluation suite, a platform foundation, an architectural rewrite. Fixed scope, named outcomes.",
  },
  {
    code: "F-03",
    name: "Advisory",
    duration: "Ongoing, light-touch",
    body: "A standing relationship with leadership. Architecture reviews, design critique, and the kind of judgement that is most useful when it is available before the decision is made.",
  },
];

export const decline: { title: string; body: string }[] = [
  {
    title: "Purely tactical mandates.",
    body: "Work whose horizon is shorter than its consequences. We will recommend other studios where the right answer is to ship quickly and revisit later.",
  },
  {
    title: "Time-and-materials structures without named outcomes.",
    body: "We work to outcomes, not hours. Engagements that cannot be expressed as a named change to the system are not a fit for our practice.",
  },
  {
    title: "Displacement-only AI work.",
    body: "We do not take engagements whose only stated goal is reducing headcount. Our AI work makes existing roles more capable, not absent.",
  },
  {
    title: "Engagements without a single decision-maker.",
    body: "Where the buyer of the work and the receiver of the work cannot align on the shape of the answer, we will not begin.",
  },
];
