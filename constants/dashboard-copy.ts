import type { DashIconName } from "@/components/dashboard/icons";

// Sample copy and records shown in the dashboards

export interface Milestone {
  label: string;
  detail: string;
  state: "done" | "current" | "todo";
}

export const FREELANCER_CONTRACT = {
  title: "Product Designer for Fintech Mobile App",
  meta: "Payline Africa · Fixed price $3,200 · Started 3 Dec",
  progressLabel: "1 of 3 milestones · $1,000 released",
  progress: 33,
  milestones: [
    { label: "Audit & usability test", detail: "$1,000 · Paid 6 Dec", state: "done" },
    { label: "Onboarding & wallet redesign", detail: "$1,400 · Due 12 Dec", state: "current" },
    { label: "Prototype & handover", detail: "$800 · Due 20 Dec", state: "todo" },
  ] satisfies Milestone[],
  details: [
    { label: "Client", value: "Payline Africa" },
    { label: "Payment protection", value: "Funds held for each milestone" },
  ],
  agreement: { label: "Agreement", value: "Signed 3 Dec 2026" },
  completed: [
    { title: "Checkout redesign", meta: "Moniq Retail · $1,900 · ★ 5.0" },
    { title: "Banking app UX audit", meta: "Cowry Bank · $1,200 · ★ 4.9" },
  ],
};

export const WALLET = {
  balance: "$1,240.00",
  inEscrow: { value: "$1,400.00", note: "Released when milestone 2 is approved" },
  earned: "$14,860",
  payout: { title: "Bank transfer · GTBank", note: "Account ending 0291" },
  transactions: [
    { date: "6 Dec", label: "Milestone 1 · Payline Africa", amount: "+$1,000.00" },
    { date: "30 Nov", label: "Withdrawal to bank", amount: "−$900.00" },
    { date: "24 Nov", label: "Final payment · Moniq Retail", amount: "+$1,140.00" },
    { date: "24 Nov", label: "Service fee", amount: "−$60.00" },
    { date: "12 Nov", label: "Milestone 1 · Moniq Retail", amount: "+$760.00" },
  ],
};

export const PROFILE = {
  name: "Amina Bello",
  headline: "Product Designer · Abuja, Nigeria · $30/hr · Available next week",
  sections: [
    {
      title: "Professional Overview",
      text: "I design clear, accessible product flows for fintech and health apps, with research behind every decision. 6 years, 14 shipped products.",
    },
    {
      title: "Work Experience",
      text: "Senior Product Designer, Cowry Bank (2022–2025) · Product Designer, Medlink (2019–2022)",
    },
  ],
  skills: ["Figma", "UI/UX", "Prototyping", "Design Systems", "User Research", "Usability Testing"],
  portfolio: [
    { title: "Wallet redesign", colours: "#0B5224,#55834C" },
    { title: "Clinic booking", colours: "#C88D14,#EDAC26" },
    { title: "Checkout flow", colours: "#2F6B35,#0B5224" },
  ],
  missing: ["Education & Certifications", "Work Preferences"],
  verification: [
    { label: "Identity", done: true },
    { label: "Portfolio review", done: true },
    { label: "Skills test", done: true },
    { label: "Reference check", done: false },
  ],
  strength: [
    { label: "Professional Overview", done: true },
    { label: "Skills & Expertise", done: true },
    { label: "Work Experience", done: true },
    { label: "Portfolio & Previous Projects", done: true },
    { label: "Education & Certifications", done: false },
    { label: "Work Preferences", done: false },
  ],
  strengthPercent: 67,
};

export interface AiTool {
  title: string;
  text: string;
  icon: DashIconName;
  prompt: string;
  output: string;
}

export const AI_TOOLS: AiTool[] = [
  {
    title: "Upwork Profile Advisor",
    text: "Get help presenting your skills and experience clearly on your Upwork profile.",
    icon: "users",
    prompt: "Paste your current profile headline and overview.",
    output:
      'Headline: Product designer for fintech and health apps · Research-led, shipped 14 products\n\nWhat to change:\n1. Lead with outcomes (e.g. "cut transfer drop-off by 18%").\n2. Move "Figma, prototyping" into skills and use the overview for results.\n3. Add one line on how you work with engineers.',
  },
  {
    title: "Proposal Writer & Reviewer",
    text: "Organise your ideas and improve how you respond to project opportunities.",
    icon: "doc",
    prompt: "Paste the job description, or choose one of your saved jobs.",
    output:
      "Opening: mirror the client’s problem in one sentence.\nProof: one relevant result with a number.\nPlan: 3 steps with timings.\nClose: suggest a short call and give two times.",
  },
  {
    title: "Pricing & Scope Assistant",
    text: "Think through project requirements, deliverables and pricing before making a proposal.",
    icon: "money",
    prompt: "Describe the project and the deliverables.",
    output:
      "Scope: 15 screens + prototype + handover\nEstimate: 60–70 hours\nSuggested fixed price: $2,800 – $3,400\nSplit into 3 milestones: 30% / 45% / 25%",
  },
  {
    title: "Client Discovery Assistant",
    text: "Get support identifying the types of clients and projects that fit your services.",
    icon: "target",
    prompt: "Describe your services and the clients you enjoy working with.",
    output:
      "Best-fit clients: Series A fintechs and health startups in Nigeria, Kenya and Ghana with 1–3 product teams.\nWhere to look: product leads posting about app redesigns; accelerator cohorts.\nOpening angle: a free 15-minute onboarding audit.",
  },
];

export const EMPLOYER_CONTRACTS = [
  {
    title: "Growth Marketer (3 months)",
    person: "Grace Mensah",
    image: "/assets/images/people/p5.jpg",
    terms: "$900 / month",
    stage: "Month 2 of 3",
    progress: 66,
    review: "Weekly report submitted",
    approve: "Approve & pay",
  },
  {
    title: "Data Analyst – Power BI Dashboards",
    person: "Kwame Owusu",
    image: "/assets/images/people/p6.jpg",
    terms: "$28 / hr · 40 hrs/week max",
    stage: "Milestone 2 submitted",
    progress: 60,
    review: "Sales dashboard with branch filters",
    approve: "Approve & release $1,200",
  },
];

export const INVOICES = [
  { id: "INV-2026-121", person: "Grace Mensah", date: "1 Dec", amount: "$900.00", paid: false },
  { id: "INV-2026-118", person: "Kwame Owusu", date: "28 Nov", amount: "$1,120.00", paid: true },
  { id: "INV-2026-112", person: "Amina Bello", date: "20 Nov", amount: "$1,000.00", paid: true },
  { id: "INV-2026-104", person: "Grace Mensah", date: "1 Nov", amount: "$900.00", paid: true },
];

export const PAYMENTS = {
  spend: { value: "$3,460", note: "Across 2 active contracts and 1 completed milestone" },
  method: { title: "Visa ending 4417", note: "Expires 08/28" },
  escrow: { value: "$2,600", note: "Protected until milestones are approved" },
};

export interface TeamMember {
  name: string;
  email: string;
  role: string;
  status: "Active" | "Invited";
}

export const TEAM: TeamMember[] = [
  {
    name: "Tunde Adeyemi",
    email: "tunde@payline.africa",
    role: "Organisation Owner",
    status: "Active",
  },
  { name: "Ada Okafor", email: "ada@payline.africa", role: "Hiring Manager", status: "Active" },
  { name: "Kofi Mensah", email: "kofi@payline.africa", role: "Finance Approver", status: "Active" },
  { name: "Zanele Dube", email: "zanele@payline.africa", role: "Viewer", status: "Invited" },
];

export const TEAM_ROLES = ["Hiring Manager", "Finance Approver", "Viewer"];

export const COMPANY = {
  initials: "PA",
  name: "Payline Africa",
  meta: "Fintech · Lagos, Nigeria · 51–200 people",
  checks: [
    { label: "Organisation verified", done: true },
    { label: "Payment method added", done: true },
    { label: "Company description", done: false },
  ],
};

export const SESSIONS = [
  { device: "Chrome on Windows", place: "Lagos, Nigeria", when: "now", current: true },
  { device: "Safari on iPhone", place: "Lagos, Nigeria", when: "2 hours ago", current: false },
  { device: "Chrome on Mac", place: "Abuja, Nigeria", when: "3 days ago", current: false },
];

export const ACCOUNT_EMAIL = {
  freelancer: "amina.bello@email.com",
  employer: "tunde@payline.africa",
};

export const EMPLOYER_ACTIVITY = [
  { text: "Amina Bello accepted your interview invite", when: "10 min ago" },
  { text: "Kwame Owusu submitted Milestone 2", when: "Yesterday" },
  { text: "Invoice INV-2026-118 paid", when: "Mon" },
];

export const JOB_FORM = {
  categories: [
    "Product & Design",
    "Technology & Software",
    "AI & Data",
    "Marketing & Content",
    "Business & Operations",
  ],
  levels: ["Entry", "Intermediate", "Expert"],
  budgetTypes: ["Fixed price", "Hourly", "Monthly"],
  filterCategories: ["Product & Design", "Technology & Software", "Marketing & Content"],
  filterTypes: ["Fixed price", "Hourly", "Monthly"],
  budgets: ["Any budget", "Under $1,000", "$1,000 – $3,000", "$3,000+"],
};

export const HIGHLIGHT_SKILLS = [
  "Figma",
  "UI/UX",
  "Prototyping",
  "Design Systems",
  "User Research",
];
