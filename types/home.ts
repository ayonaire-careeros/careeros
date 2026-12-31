export type Audience = "employer" | "candidate";

export interface LinkItem {
  label: string;
  href: string;
}

export interface HeroContent {
  // Words wrapped in ** are shown in brand yellow
  title: string;
  lead: string;
  buttons: LinkItem[];
  image: string;
  shortlist: { eyebrow: string; title: string; more: string; avatars: string[] };
  approval: { eyebrow: string; text: string };
  pill: string;
  marquee: string[];
}

export interface TrustedContent {
  label: string;
  logos: { name: string; src: string }[];
  stats: { value: string; label: string }[];
}

export interface NeedItem {
  num: string;
  title: string;
  tag: string;
  text: string;
  href: string;
  cta: string;
}

export interface NeedsContent {
  heading: string;
  lead: string;
  footnote: string;
  employer: NeedItem[];
  candidate: NeedItem[];
}

export type ProblemGroup = "attract" | "discover" | "hire" | "employ" | "manage" | "build";

export interface ProblemItem {
  group: ProblemGroup;
  // Extra keywords the search box matches against
  search: string;
  num: string;
  quote: string;
  tag: string;
  text: string;
  href: string;
  cta: string;
}

export interface ProblemsContent {
  heading: string;
  lead: string;
  groups: Record<string, { label: string; line: string }>;
  items: ProblemItem[];
}

export interface SolutionCard {
  num: string;
  title: string;
  tagline: string;
  text: string;
  features: string[];
  cta: string;
}

export interface SolutionTrack {
  label: string;
  count: string;
  cards: SolutionCard[];
}

export interface SolutionsContent {
  heading: string;
  lead: string;
  tracks: SolutionTrack[];
  closing: {
    eyebrow: string;
    title: string[];
    lead: string;
    note: string;
    paths: { tone: "green" | "white"; href: string; kicker: string; title: string; text: string }[];
  };
}

export interface NumbersContent {
  heading: string;
  lead: string;
  stats: { title: string; text: string; value: string }[];
}

export interface TechRow {
  num: string;
  title: string;
  quote: string;
  text: string;
  tags: string[];
  cta: string;
}

export interface TechContent {
  heading: string;
  lead: string;
  cta: LinkItem;
  rows: TechRow[];
}

export interface ProcessContent {
  eyebrow: string;
  heading: string;
  lead: string;
  steps: { title: string; text: string }[];
  startCta: LinkItem;
  cta: string;
  ctaHref: string;
}

export interface VettingContent {
  heading: string;
  lead: string;
  points: string[];
  stages: { num: string; title: string; text: string; width: number }[];
}

export interface ServiceItem {
  kicker: string;
  title: string;
  text: string;
  included: string[];
  pricing: string;
  href: string;
  cta: string;
}

export interface ServicesContent {
  heading: string;
  lead: string;
  tabs: { num: string; label: string }[];
  items: ServiceItem[];
  band: { title: string; text: string; cta: string; href: string };
}

export interface NetworkContent {
  heading: string;
  buttons: LinkItem[];
  groups: { title: string; count: string; roles: string[] }[];
}

export interface TeamContent {
  heading: string;
  lead: string;
  members: { image: string; name: string; role: string }[];
  buttons: LinkItem[];
}

export interface Testimonial {
  tone: "sage" | "white" | "gold";
  tag: string;
  headline: string;
  text: string;
  image: string;
  name: string;
  role: string;
}

export interface TestimonialsContent {
  heading: string;
  lead: string;
  tabs: { id: string; label: string }[];
  sets: Record<string, Testimonial[]>;
  link: LinkItem;
}

export interface CaseSlide {
  badge: string;
  quote: string;
  text: string;
  name: string;
  role: string;
  metrics: { value: string; label: string }[];
}

export interface CasesContent {
  heading: string;
  images: { src: string; alt: string }[];
  slides: CaseSlide[];
  note: string;
  link: LinkItem;
  readLink: LinkItem;
}

export interface TrustContent {
  heading: string;
  cta: LinkItem;
  items: { num: string; title: string; text: string }[];
}

export interface SupportedContent {
  eyebrow: string;
  heading: string;
  text: string;
  partners: { name: string; role: string; logo?: string }[];
}

export interface FormAudienceContent {
  title: string;
  sub: string;
  options: string[];
  emailLabel: string;
  emailPlaceholder: string;
  placeholder: string;
}

export interface FormContent {
  heading: string;
  lead: string;
  next: {
    eyebrow: string;
    steps: { num: string; title: string; text: string }[];
    chips: string[];
  };
  employer: FormAudienceContent;
  candidate: FormAudienceContent;
  consent: string;
  submit: string;
  done: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  heading: string;
  lead: string;
  safety: string;
  help: { title: string; text: string; cta: string; href: string };
  employer: FaqItem[];
  candidate: FaqItem[];
}

export interface InsightsContent {
  heading: string;
  cta: LinkItem;
  items: { image: string; meta: string; title: string; text: string; cta: string }[];
}

export interface FinalCtaContent {
  title: string;
  text: string;
  audiences: { kicker: string; label: string; href: string }[];
}

export interface HomeContent {
  hero: HeroContent;
  trusted: TrustedContent;
  needs: NeedsContent;
  problems: ProblemsContent;
  solutions: SolutionsContent;
  numbers: NumbersContent;
  tech: TechContent;
  process: ProcessContent;
  vetting: VettingContent;
  services: ServicesContent;
  network: NetworkContent;
  team: TeamContent;
  testimonials: TestimonialsContent;
  cases: CasesContent;
  trust: TrustContent;
  supported: SupportedContent;
  form: FormContent;
  faq: FaqContent;
  insights: InsightsContent;
  finalCta: FinalCtaContent;
}
