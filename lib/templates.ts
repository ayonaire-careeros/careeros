import type { PageBlock, PageContent, TemplateId } from "@/types/page";

type BlockType = PageBlock["type"];

export interface TemplateSpec {
  title: string;
  // What the layout is for, in one line
  purpose: string;
  // Block types a page on this template must contain
  requires: BlockType[];
}

// The shared page layouts
export const TEMPLATES: Record<TemplateId, TemplateSpec> = {
  "talent-category": {
    title: "Talent category",
    purpose:
      "Specialist recruitment for one field: pitch, role marquee, why it is hard, what you get, skills, request form",
    requires: ["hero", "marquee", "cards", "split", "cta"],
  },
  "role-family": {
    title: "Role family",
    purpose: "The roles we source for in one field, how it works, call to action",
    requires: ["hero", "cards", "steps", "cta"],
  },
  "professional-pool": {
    title: "Professional pool",
    purpose: "A showcase of verified professionals for one field",
    requires: ["hero", "marquee", "cards", "cta"],
  },
  "career-service": {
    title: "Career service",
    purpose: "A human career service: what it is, how it works, plans and prices, related services",
    requires: ["hero", "cards", "steps"],
  },
  "ai-agent": {
    title: "AI career agent",
    purpose: "One AI career support agent: hero, how it works, plans",
    requires: ["hero"],
  },
  "hr-feature": {
    title: "Workforce management feature",
    purpose: "One HR module with a product preview, capabilities and a demo request",
    requires: ["hero", "split"],
  },
  directory: {
    title: "Directory",
    purpose: "A searchable, filterable list of people or listings with a detail dialog",
    requires: ["hero", "directory"],
  },
  "employer-solution": {
    title: "Employer solution",
    purpose:
      "An employer or hiring service: benefits, process, pricing or comparison, FAQ, enquiry",
    requires: ["hero"],
  },
  "marketing-landing": {
    title: "Marketing landing",
    purpose:
      "A hiring or freelancing landing page with its own layout, stored as element trees, and sometimes a live board",
    requires: ["layout"],
  },
  company: {
    title: "Company and information",
    purpose: "About, mission, careers, contact and similar pages",
    requires: ["hero"],
  },
  legal: {
    title: "Legal",
    purpose: "Privacy policy and terms with a contents list",
    requires: ["hero", "legal"],
  },
};

// Block types the page is missing for its template
export function missingBlocks(page: PageContent): BlockType[] {
  const present = new Set(page.blocks.map((b) => b.type));
  return TEMPLATES[page.template].requires.filter((t) => !present.has(t));
}
