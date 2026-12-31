// Records for the job and freelance boards

export interface Job {
  id: string;
  companyId: string;
  company: string;
  title: string;
  tagline: string;
  companySize: string;
  industry: string;
  function: string;
  level: string;
  years: string;
  workMode: string;
  location: string;
  salary: string | null;
  salaryMax: number;
  daysAgo: number;
  views: number;
  applicants: number;
  skills: string[];
  summary: string;
  responsibilities: string[];
  requirements: string[];
  colors: [string, string];
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  hq: string;
  country: string;
  size: string;
  tagline: string;
  colors: [string, string];
  rating: number;
  replyHours: number;
  joinedDaysAgo: number;
  openRoles: number;
  payShown: number;
  roles: { id: string; title: string; location: string; workMode: string; salary: string | null }[];
}

export interface FreelanceJob {
  id: string;
  title: string;
  client: string;
  category: string;
  budget: string;
  budgetValue: number;
  payType: string;
  skills: string[];
  level: string;
  posted: string;
  summary: string;
  featured: boolean;
}

export interface FinderTalent {
  id: string;
  name: string;
  image: string | null;
  role: string;
  location: string;
  skills: string[];
  rate: number;
  rating: number;
  jobsDone: number;
  available: boolean;
  vetted: boolean;
  level: string;
  bio: string;
}

export interface FinderJob {
  id: string;
  title: string;
  meta: string;
  skills: string[];
  level: string;
}
