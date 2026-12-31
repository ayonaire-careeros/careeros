// Industry projects: the catalogue entries and the detail pages

export interface ProjectThumb {
  // CSS gradient behind the thumbnail
  background: string;
  level: string;
  title: string;
  flow: string[];
}

export type OverviewSection =
  | { kind: "list"; title: string; items: string[] }
  | {
      kind: "arch";
      title: string;
      nodes: { step: string; name: string; key: boolean }[];
      ops: string[];
      caption: string;
      // room for the steps on a phone, where the design lets them run wider than the text
      phoneWidth?: number;
    };

export interface Project {
  slug: string;
  // the projects shown under this one, in the design's order
  related: string[];
  title: string;
  // Short line for catalogue cards
  summary: string;
  lead: string;
  area: string;
  spec: string;
  level: string;
  industry: string;
  tags: string[];
  tools: string[];
  meta: { icon: string | null; text: string }[];
  thumb: ProjectThumb;
  tabs: string[];
  overview: OverviewSection[];
  prerequisites: { title: string; items: string[] };
  plan: { title: string; steps: { num: string; title: string; sessions: string }[] };
  instructor: { initials: string; name: string; role: string; experience: string };
  // Code snippet in the side panel. **double asterisks** mark highlighted words
  code: string;
  membership: {
    title: string;
    text: string;
    price: string;
    per: string;
    cta: { label: string; href: string };
    alt: { label: string; href: string };
  };
  facts: { label: string; value: string }[];
}
