// Copy for the interactive board pages

export interface FilterMenu {
  key: "mode" | "pay" | "f" | "lv" | "d";
  label: string;
  options: string[];
}

export const jobsPage = {
  eyebrow: "CAVALIERS OS JOBS · REVIEWED COMPANIES · PAY UP FRONT",
  title: "Find a role worth moving for",
  lead: "Every role here comes from a company we’ve checked, and most show the salary band before you apply. Browse freely, and sign up when one is worth your time.",
  browse: [
    "Engineering",
    "Product",
    "Design",
    "Data",
    "AI & ML",
    "Remote roles",
    "Jobs in Lagos",
    "Jobs in Nairobi",
    "Jobs in Accra",
    "Jobs in Cape Town",
  ],
  statNotes: {
    roles: "Salary bands shown whenever the company shares them.",
    companies: "Reviewed teams, with confidential roles clearly labelled.",
  },
  filters: [
    { key: "mode", label: "Work mode", options: ["Remote", "Hybrid", "On-site"] },
    { key: "pay", label: "Pay", options: ["Shows salary"] },
    {
      key: "f",
      label: "Function",
      options: [
        "Engineering",
        "Product",
        "Design",
        "Data",
        "AI & ML",
        "Sales & Growth",
        "Operations",
        "Finance",
      ],
    },
    { key: "lv", label: "Experience level", options: ["Entry", "Mid", "Senior", "Lead"] },
    { key: "d", label: "Date posted", options: ["Last 24 hours", "Last 3 days", "Last 7 days"] },
  ] satisfies FilterMenu[],
  sorts: [
    { value: "best", label: "Best match" },
    { value: "new", label: "Newest" },
    { value: "pay", label: "Highest pay" },
  ],
  collectionsEyebrow: "COLLECTIONS",
  collectionsTitle: "Browse by category",
  collections: [
    ["Engineering jobs", "salary shown on most roles"],
    ["Remote jobs", "work from anywhere in Africa"],
    ["Jobs in Lagos, Nigeria", "hybrid and on-site"],
    ["Fintech jobs", "payments, banking, lending"],
    ["Data jobs", "analysts, engineers, scientists"],
    ["AI & ML jobs", "LLMs, speech, vision"],
    ["Product jobs", "PMs and product leads"],
    ["Design jobs", "product, UX and learning design"],
    ["Jobs in Nairobi, Kenya", "health, fintech, logistics"],
    ["Jobs in Accra, Ghana", "logistics and commerce"],
    ["Jobs in Cape Town, South Africa", "energy and banking"],
    ["Entry-level jobs", "0–2 years of experience"],
    ["Senior and lead roles", "5+ years of experience"],
    ["Sales & growth jobs", "B2B, SMB and marketing"],
    ["Healthtech jobs", "clinical product and engineering"],
    ["Jobs with salary up front", "every listing shows pay"],
  ] as [string, string][],
  cta: {
    eyebrow: "FOR EMPLOYERS",
    title: "Hiring? Put your role in front of people who are ready to move",
    primary: { label: "Post a Job", href: "/post-job" },
    secondary: { label: "For Companies", href: "/jobs-for-companies" },
  },
};

export const companiesPage = {
  eyebrow: "12 COMPANIES HIRING NOW",
  title: "Explore companies",
  sub: "See the team before you apply.",
  intro:
    "A job ad tells you the title. Here you see the office, the people and the pay first, so the only surprise on day one is how good the coffee is.",
  searchPlaceholder: "Search by company, industry or city",
  featuredTitle: "Featured companies",
  rows: [
    { key: "most", title: "Hiring the most", text: "The longest lists of open roles right now." },
    { key: "pay", title: "Pay on the table", text: "Salary shown on most of their roles." },
    { key: "new", title: "New on Cavaliers OS", text: "Joined in the last 60 days." },
  ] as { key: "most" | "pay" | "new"; title: string; text: string }[],
  allTitle: "All companies",
  allText: "Filter by industry, country and how they hire.",
  industries: [
    "Agritech",
    "Artificial Intelligence",
    "Banking",
    "Clean Energy",
    "Cloud & DevOps",
    "Data & Analytics",
    "E-commerce",
    "Edtech",
    "Fintech",
    "Healthtech",
    "Insurtech",
    "Logistics",
  ],
  countries: [
    "Egypt",
    "Ghana",
    "Kenya",
    "Nigeria",
    "Remote",
    "Rwanda",
    "South Africa",
    "United Kingdom",
  ],
  sorts: [
    { value: "most", label: "Most open roles" },
    { value: "rated", label: "Highest rated" },
    { value: "reply", label: "Fastest to reply" },
    { value: "new", label: "Newest" },
    { value: "az", label: "A–Z" },
  ],
  cta: {
    eyebrow: "FOR EMPLOYERS",
    title: "Want your company in Explore? Create a free company page",
    primary: { label: "Create Company Page", href: "/jobs-for-companies" },
    secondary: { label: "Post a Job", href: "/post-job" },
  },
};

export const findTalentPage = {
  crumbs: [
    { label: "Home", href: "/" },
    { label: "Freelancing Platform", href: "/marketplace" },
  ],
  title: "Find talent",
  subBrowse: "Explore freelancers and find your perfect match",
  subMatch: "Viewing ranked matches for your job",
  searchPlaceholder: "Search by skill, role, or keyword...",
  skillGroups: [
    {
      label: "Development",
      skills: ["React", "Node.js", "TypeScript", "Next.js", "React Native", "Flutter"],
    },
    { label: "Design", skills: ["Figma", "UI/UX", "Design Systems", "Prototyping"] },
    {
      label: "Data & AI",
      skills: ["Python", "SQL", "Power BI", "Machine Learning", "LLMs", "RAG"],
    },
    { label: "Cloud & DevOps", skills: ["AWS", "Docker", "Kubernetes", "CI/CD"] },
    { label: "Marketing", skills: ["SEO", "Google Ads", "Social Media", "Content Writing"] },
    { label: "Business", skills: ["Lead Generation", "Customer Support", "Notion", "HubSpot"] },
  ],
  levels: [
    { value: "", label: "Any level" },
    { value: "Entry", label: "Entry" },
    { value: "Intermediate", label: "Intermediate" },
    { value: "Expert", label: "Expert" },
  ],
  bannerTitle: "Want better matches?",
  bannerText: "Select a job to see freelancers ranked by fit score",
  matchEmptyTitle: "Select a job to see your best matches",
  matchEmptyText:
    "Choose one of your posted jobs and we’ll rank freelancers by how well their skills, experience and availability fit it.",
  note: "Sample profiles shown for illustration.",
};
