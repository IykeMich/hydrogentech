export type Essay = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  date: string;
  readingTime: number;
  author: string;
  tags: string[];
};

export const essays: Essay[] = [
  {
    slug: "the-discipline-of-evaluation",
    index: "J-003",
    title: "The discipline of evaluation.",
    summary:
      "In production, the moat is not the model. The moat is the system that knows when the model is wrong.",
    date: "2026-04-22",
    readingTime: 7,
    author: "Hydrogen Technologies",
    tags: ["Applied AI", "Evaluation", "Production"],
  },
  {
    slug: "domain-seams",
    index: "J-002",
    title: "Domain seams: where systems quietly come apart.",
    summary:
      "The most expensive defects in legacy systems are not bugs. They are misnamed boundaries — places where ownership and contracts have drifted from the original drawing.",
    date: "2026-03-14",
    readingTime: 8,
    author: "Hydrogen Technologies",
    tags: ["Architecture", "Legacy systems"],
  },
  {
    slug: "on-restraint",
    index: "J-001",
    title: "On restraint.",
    summary:
      "The most consequential design decisions are the ones not made. A short essay on why disciplined removal is engineering's most underrated act.",
    date: "2026-02-02",
    readingTime: 6,
    author: "Hydrogen Technologies",
    tags: ["Systems thinking", "Discipline"],
  },
];

export function getEssay(slug: string): Essay | undefined {
  return essays.find((e) => e.slug === slug);
}

export function getAllEssaySlugs(): string[] {
  return essays.map((e) => e.slug);
}

export function getEssayNeighbours(slug: string): {
  prev?: Essay;
  next?: Essay;
} {
  const sorted = [...essays].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
  const i = sorted.findIndex((e) => e.slug === slug);
  if (i === -1) return {};
  return {
    prev: i > 0 ? sorted[i - 1] : undefined,
    next: i < sorted.length - 1 ? sorted[i + 1] : undefined,
  };
}
