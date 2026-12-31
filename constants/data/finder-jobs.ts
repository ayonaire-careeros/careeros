import type { FinderJob } from "@/types/board";

// The hiring manager's open jobs on /find-talent
export const finderJobs: FinderJob[] = [
  {
    id: "j1",
    title: "Senior React Developer",
    meta: "Fixed price · $3,000 – $4,500 · Posted 2 days ago",
    skills: ["React", "TypeScript", "Node.js", "AWS"],
    level: "Expert",
  },
  {
    id: "j2",
    title: "Data Analyst – Power BI Dashboards",
    meta: "Hourly · $25 – $35 / hr · Posted 4 days ago",
    skills: ["SQL", "Power BI", "Excel", "Python"],
    level: "Intermediate",
  },
  {
    id: "j3",
    title: "AI Engineer for RAG Assistant",
    meta: "Fixed price · $4,000 – $6,000 · Posted today",
    skills: ["Python", "LLMs", "RAG", "FastAPI", "LangChain"],
    level: "Expert",
  },
  {
    id: "j4",
    title: "Growth Marketer (3 months)",
    meta: "Monthly · $900 / month · Posted 1 week ago",
    skills: ["SEO", "Google Ads", "Social Media", "Analytics"],
    level: "Intermediate",
  },
];
