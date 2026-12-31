import type * as Sample from "@/constants/dashboard-copy";

export type WorkspaceKind = "employer" | "freelancer";

export type ProposalStatus = "Interview" | "Shortlisted" | "Viewed" | "Submitted" | "Declined";
export type TalentStatus = "New" | "Interview" | "Shortlisted" | "Viewed" | "Submitted" | "Hired";
export type PostedJobStatus = "Open" | "Interviewing" | "Hired" | "Draft";
export type ProjectStatus = "In progress" | "Completed" | "Starting soon";

export interface DashboardJob {
  id: string;
  title: string;
  company: string;
  category: string;
  pay: string;
  type: string;
  level: string;
  posted: string;
  skills: string[];
  description: string;
  // How well the job matches the signed-in freelancer, 0 to 100
  fit: number;
  proposals: number;
}

export interface DashboardProposal {
  job: string;
  company: string;
  bid: string;
  sent: string;
  status: ProposalStatus;
}

// A freelancer who proposed on the employer's open job
export interface DashboardTalent {
  id: string;
  name: string;
  role: string;
  image: string;
  location: string;
  rate: number;
  rating: number;
  skills: string[];
  fit: number;
  bid: string;
  cover: string;
  status: TalentStatus;
}

export interface DashboardPostedJob {
  id: string;
  title: string;
  status: PostedJobStatus;
  proposals: number;
  shortlisted: number;
  hired: number;
  posted: string;
  pay: string;
}

export interface ProjectTask {
  label: string;
  done: boolean;
}

export interface ProjectFile {
  name: string;
  size: string;
  date: string;
}

// A freelancer's workspace for one client project
export interface DashboardProject {
  id: string;
  name: string;
  company: string;
  image: string;
  status: ProjectStatus;
  due: string;
  tasks: ProjectTask[];
  files: ProjectFile[];
}

export interface DashboardRecords {
  jobs: DashboardJob[];
  proposals: DashboardProposal[];
  talent: DashboardTalent[];
  postedJobs: DashboardPostedJob[];
  projects: DashboardProject[];
}

export interface ChatMessage {
  from: "me" | "them";
  text: string;
  time: string;
}

export interface ChatThread {
  name: string;
  role: string;
  image: string;
  unread: number;
  messages: ChatMessage[];
}

export type Threads = ChatThread[];

export interface DashboardUser {
  name: string;
  role: string;
  image: string;
  workspace: string;
  workspaceRole: string;
  // One or two letters shown in the workspace badge
  initials: string;
  // Label of the link that switches to the other workspace
  otherLabel: string;
}

// Money, contract, team and security records of the signed-in account
export interface AccountRecords {
  contract: typeof Sample.FREELANCER_CONTRACT;
  employerContracts: typeof Sample.EMPLOYER_CONTRACTS;
  activity: typeof Sample.EMPLOYER_ACTIVITY;
  wallet: typeof Sample.WALLET;
  invoices: typeof Sample.INVOICES;
  payments: typeof Sample.PAYMENTS;
  profile: typeof Sample.PROFILE;
  team: typeof Sample.TEAM;
  company: typeof Sample.COMPANY;
  sessions: typeof Sample.SESSIONS;
  accountEmail: typeof Sample.ACCOUNT_EMAIL;
}

export interface WorkspaceData {
  kind: WorkspaceKind;
  user: DashboardUser;
  records: DashboardRecords;
  threads: Threads;
  account: AccountRecords;
}

// A page of the signed-in workspace
export interface WorkspaceView {
  slug: string;
  label: string;
  subtitle: string;
  icon: import("@/components/dashboard/icons").DashIconName;
}
