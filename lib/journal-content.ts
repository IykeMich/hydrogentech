import type { ComponentType } from "react";
import OnRestraint from "@/content/journal/on-restraint.mdx";
import DomainSeams from "@/content/journal/domain-seams.mdx";
import TheDisciplineOfEvaluation from "@/content/journal/the-discipline-of-evaluation.mdx";

export const essayContent: Record<string, ComponentType> = {
  "on-restraint": OnRestraint,
  "domain-seams": DomainSeams,
  "the-discipline-of-evaluation": TheDisciplineOfEvaluation,
};
