import type { DirectorySpec } from "./directory";
import type { MockApp } from "./mock";

// Content model for the templated marketing pages (everything except the home page and dashboards)

export type ActionVariant = "green" | "yellow" | "outline" | "white" | "ghost";

export interface Action {
  label: string;
  href: string;
  variant: ActionVariant;
}

export interface TextLink {
  label: string;
  href: string;
}

export type Tone = "white" | "cream" | "green";

// Optional heading group shared by most blocks
export interface AfterContent {
  note?: string;
  // the note sits centred under price cards
  center?: boolean;
  links?: { label: string; href: string; start?: boolean }[];
  action?: Action;
}

export interface BlockHeader {
  footer?: AfterContent;
  // widest a centred heading may run, when it differs from 860px
  titleWidth?: number;
  // the intro under the title, where the design makes it wider than usual
  leadWidth?: number;
  // where the design sets its own space above or below a section
  pad?: { top?: 0 | 110; bottom?: 64 };
  // keeps the full top padding where the design has an anchor between two sections
  spaced?: boolean;
  // Anchor id, so links like #apply and #pricing keep working
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: string[];
  actions?: Action[];
  align?: "center";
}

export interface HeroFloat {
  tone: "light" | "dark";
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  label?: string;
  value?: string;
  // smaller line under the value
  sub?: string;
  progress?: number;
  ring?: number;
  rows?: { title: string; sub: string; score: string }[];
}

export interface HeroBlock {
  type: "hero";
  variant: "split" | "center";
  dark?: boolean;
  crumbs?: { label: string; href?: string }[];
  eyebrow?: string;
  title: string;
  lead: string;
  actions: Action[];
  chips?: string[];
  image?: string;
  floats?: HeroFloat[];
  strip?: string[];
  stats?: { value: string; label: string }[];
  // stats drawn as boxes
  statCards?: boolean;
  // Product preview shown beside the headline on workforce pages
  mock?: MockApp;
}

export interface MarqueeBlock {
  type: "marquee";
  items: string[];
}

export interface CardItem {
  // the "Pricing" box above the button
  meta?: { label: string; value: string };
  // Key into the page icon set
  icon?: string;
  num?: string;
  kicker?: string;
  title?: string;
  sub?: string;
  text?: string;
  list?: string[];
  price?: { amount: string; yearly?: string; note: string };
  tag?: string;
  featured?: boolean;
  // green card on a light section
  dark?: boolean;
  // Small role tags under the title
  chips?: string[];
  // Cream card instead of white
  tint?: boolean;
  // Plan layout: does not fill with colour on hover
  plan?: boolean;
  action?: Action;
  link?: TextLink;
  // picture behind a bento card, with the words over it
  photo?: string;
  // Column span in a 6-column bento grid
  span?: number;
}

export interface CardsBlock extends BlockHeader {
  // a pair of cards held to the middle of the page
  narrow?: boolean;
  backdrop?: boolean;
  type: "cards";
  tone: Tone;
  columns: 2 | 3 | 4;
  layout: "grid" | "bento";
  cards: CardItem[];
  // Show a monthly/yearly switch that changes the plan prices
  billing?: boolean;
  headGap?: boolean;
}

export interface StepsBlock extends BlockHeader {
  // set when the steps wrap into rows, which drops the joining line
  columns?: number;
  type: "steps";
  tone: Tone;
  steps: { num: string; title: string; text: string }[];
  // buttons centred under the steps
  after?: Action[];
}

export interface FormField {
  name: string;
  label: string;
  kind: "text" | "email" | "tel" | "select" | "textarea" | "number" | "url";
  placeholder?: string;
  required?: boolean;
  optional?: boolean;
  options?: string[];
}

export interface FormSpec {
  // choice shown as a row of buttons above the fields, sent as _type
  segments?: string[];
  rows: FormField[][];
  consent?: { text: string; link: TextLink | null };
  submit: string;
  success?: { title: string; text: string };
}

export type SplitSide =
  | { kind: "features"; items: { num: string; title: string; text: string }[] }
  | { kind: "checklist"; title: string; items: string[] }
  | { kind: "faq"; items: { q: string; a: string[] }[] }
  | { kind: "chipGroups"; groups: { title: string; chips: string[] }[] }
  | { kind: "form"; form: FormSpec };

export interface SplitBlock extends BlockHeader {
  type: "split";
  tone: Tone;
  // Picture under the intro text
  image?: string;
  // ticked lines under the intro text
  points?: string[];
  // icon, title and a line of text, shown under the intro beside a form
  details?: { icon: string; title: string; text: string }[];
  side?: SplitSide;
}

export interface DirectoryBlock extends BlockHeader {
  type: "directory";
  tone: Tone;
  spec: DirectorySpec;
}

export interface GlanceBlock extends BlockHeader {
  type: "glance";
  tone: Tone;
  items: { title: string; text: string }[];
}

export interface StatementBlock extends BlockHeader {
  type: "statement";
  tone: Tone;
}

export interface StatsBlock extends BlockHeader {
  footnote?: string;
  type: "stats";
  tone: Tone;
  items: { value: string; label: string; text: string }[];
}

export interface TableBlock extends BlockHeader {
  type: "table";
  tone: Tone;
  // the narrower heading used on the AI pricing pages
  compact?: boolean;
  // small print under the table
  note?: string;
  head: string[];
  rows: string[][];
}

export interface JobsBlock extends BlockHeader {
  type: "jobs";
  tone: Tone;
  jobs: { title: string; meta: string[]; href: string }[];
}

export interface PipelineBlock extends BlockHeader {
  type: "pipeline";
  tone: Tone;
  steps: string[];
}

export interface LegalSection {
  id: string;
  title: string;
  body: ({ p: string } | { ul: string[] })[];
}

export interface LegalBlock {
  type: "legal";
  updated: string;
  toc: TextLink[];
  sections: LegalSection[];
}

export interface ToolGridBlock extends BlockHeader {
  type: "tools";
  tone: Tone;
  tools: { icon?: string; label: string }[];
}

export interface AiPlan {
  name: string;
  price: { monthly: string; yearly?: string; note: string };
  billed?: { monthly: string; yearly: string };
  desc: string;
  uses?: string;
  features: { text: string; extra?: boolean }[];
  // Label of the button that reveals the extra features
  showAll?: string;
  footnote?: string;
  cta: {
    label: string;
    href: string | null;
    variant: "yellow" | "outline";
    // Present when the button opens a form instead of a page
    request?:
      | { kind: "custom"; name: string }
      | {
          kind: "pro";
          name: string;
          title: string;
          text: string;
          monthly: string;
          yearly: string;
        };
  };
  popular?: boolean;
  tag?: string;
}

export interface AiPlansBlock extends BlockHeader {
  type: "aiPlans";
  tone: Tone;
  plans: AiPlan[];
  strip?: { title: string; text: string; actions: Action[] };
}

export interface AiPickerBlock extends BlockHeader {
  type: "aiPicker";
  tone: Tone;
  picks: {
    id: string;
    num: string;
    icon?: string;
    title: string;
    text: string;
    note: string;
    plans: AiPlansBlock | null;
  }[];
}

export interface AiTabsBlock extends BlockHeader {
  type: "aiTabs";
  tone: Tone;
  tabs: {
    id: string;
    label: string;
    title: string;
    count: string;
    tools: { icon?: string; label: string }[];
  }[];
}

export interface AllowancesBlock extends BlockHeader {
  type: "allowances";
  tone: Tone;
  items: { num: string; title: string; text: string }[];
  note?: string;
}

export interface CapabilitiesBlock extends BlockHeader {
  type: "capabilities";
  tone: Tone;
  tabs: {
    label: string;
    icon?: string;
    title: string;
    text: string;
    count: string;
    items: string[];
  }[];
}

export interface PackageBuilderBlock {
  type: "packageBuilder";
  id?: string;
  tone: Tone;
  eyebrow: string;
  title: string;
  lead: string;
  typeLabel: string;
  types: { label: string; selected: boolean }[];
  sizeLabel: string;
  sizes: { label: string; selected: boolean }[];
  solutionsLabel: string;
  solutions: { label: string; checked: boolean }[];
  summary: { title: string; submit: string; note: string };
}

export interface TabbedBlock {
  pad?: { top?: 0 | 110; bottom?: 64 };
  type: "tabbed";
  id?: string;
  tone: Tone;
  tabs: { label: string; blocks: PageBlock[] }[];
}

export interface FaqHubBlock {
  pad?: { top?: 0 | 110; bottom?: 64 };
  type: "faqHub";
  id?: string;
  tone: Tone;
  tabs: { label: string; title: string; count: string; items: { q: string; a: string[] }[] }[];
}

export interface StoriesBlock {
  type: "stories";
  id?: string;
  tone: Tone;
  stories: {
    chip: string;
    title: string;
    text: string;
    image: string;
    stats: { value: string; label: string }[];
  }[];
}

export interface TalentShowcaseBlock extends BlockHeader {
  type: "talentShowcase";
  tone: Tone;
  // Profiles come from the talent service by id; the rest is shown only on this block
  people: {
    id: string;
    icon?: string;
    timezone: string;
    verifications: string[];
    links: string[];
  }[];
  footnote?: string;
}

export interface SpotlightBlock extends BlockHeader {
  chips?: string[];
  type: "spotlight";
  tone: Tone;
  features: { icon: string; title: string; text: string }[];
  columns: 1 | 2;
  flip: boolean;
  points?: string[];
  app: MockApp;
  footnote?: string;
}

export interface ProductTabsBlock extends BlockHeader {
  // panels sit straight on the section, with no white card
  bare?: boolean;
  type: "productTabs";
  id?: string;
  tone: Tone;
  panes: {
    tab: string;
    num: string;
    title: string;
    text: string;
    solutions?: { title: string; text: string }[];
    action?: Action;
    app: MockApp;
  }[];
}

export interface JourneyBlock extends BlockHeader {
  type: "journey";
  tone: Tone;
  tabs: { label: string; num: string; title: string; text: string; chips: string[] }[];
}

export interface EcosystemBlock extends BlockHeader {
  type: "ecosystem";
  tone: Tone;
  hub: { title: string; sub: string };
  nodes: { icon: string; title: string; text: string; href: string }[];
  columns: 3 | 6;
  action?: Action;
}

export interface BandBlock extends BlockHeader {
  type: "band";
  tone: Tone;
  note: string;
}

export interface MissionBlock {
  type: "mission";
  tone: Tone;
  eyebrow: string;
  title: string;
  text: string;
  image: string;
}

export interface TiersBlock extends BlockHeader {
  type: "tiers";
  tone: Tone;
  tiers: {
    name: string;
    badge: string;
    range: string;
    text: string;
    dark: boolean;
    label: string;
    action?: Action;
    features?: string[];
    // Extra enterprise features, grouped under tabs
    more?: { label: string; groups: { tab: string; items: string[] }[] };
    packages?: string[];
    // Summary under the package picker: team size, country and the request button
    builder?: {
      selectLabel: string;
      options: string[];
      placeholder: string;
      selected: string;
      suffix: string;
      action: Action;
      note?: string;
    };
  }[];
  note: string;
}

export interface NoteBlock {
  type: "note";
  text: string;
  // sits at the foot of the section above, on its background
  inside?: boolean;
  // plain italic line with no box
  plain?: "left" | "center";
}

// One element in a stored layout tree
export interface LayoutNode {
  t: string;
  c?: string;
  a?: Record<string, string | true>;
  k?: LayoutChild[];
  svg?: string;
  href?: string;
  type?: string;
  variant?: "green" | "yellow" | "outline" | "white" | "ghost";
  size?: "sm";
  arrow?: boolean;
}
export type LayoutChild = LayoutNode | string;

// A full-width section kept as a typed element tree, for layouts that exist on one page only
export interface LayoutBlock {
  type: "layout";
  node: LayoutNode;
}

// The searchable freelance project board with its For You, All Jobs and Saved Jobs tabs
export interface FreelanceBoardBlock {
  // keeps the top space the design has here
  spaced?: boolean;
  type: "freelanceBoard";
  id?: string;
  eyebrow: string;
  titleBefore: string;
  titleMark: string;
  lead: string;
}

export interface CtaBlock extends BlockHeader {
  type: "cta";
}

export type PageBlock =
  | HeroBlock
  | MarqueeBlock
  | CardsBlock
  | StepsBlock
  | SplitBlock
  | StatementBlock
  | StatsBlock
  | TableBlock
  | JobsBlock
  | PipelineBlock
  | NoteBlock
  | TalentShowcaseBlock
  | LayoutBlock
  | FreelanceBoardBlock
  | SpotlightBlock
  | ProductTabsBlock
  | JourneyBlock
  | EcosystemBlock
  | BandBlock
  | MissionBlock
  | TiersBlock
  | TabbedBlock
  | FaqHubBlock
  | StoriesBlock
  | AiPickerBlock
  | AiTabsBlock
  | AllowancesBlock
  | CapabilitiesBlock
  | PackageBuilderBlock
  | DirectoryBlock
  | GlanceBlock
  | ToolGridBlock
  | AiPlansBlock
  | LegalBlock
  | CtaBlock;

// Which shared layout renders the page
export type TemplateId =
  | "talent-category"
  | "role-family"
  | "professional-pool"
  | "career-service"
  | "ai-agent"
  | "hr-feature"
  | "employer-solution"
  | "company"
  | "legal"
  | "directory"
  | "marketing-landing";

export interface PageContent {
  slug: string;
  template: TemplateId;
  title: string;
  description: string;
  blocks: PageBlock[];
}
