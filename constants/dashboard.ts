import type { DashIconName } from "@/components/dashboard/icons";
import type { WorkspaceKind, WorkspaceView } from "@/types/dashboard";

// Pages in each workspace, in sidebar order
export const WORKSPACE_VIEWS: Record<WorkspaceKind, WorkspaceView[]> = {
  employer: [
    {
      slug: "dashboard",
      label: "Dashboard",
      subtitle: "Here’s what’s happening with your hiring",
      icon: "layers",
    },
    {
      slug: "post",
      label: "Post a Job",
      subtitle: "It takes about 5 minutes. You can edit it any time.",
      icon: "flag",
    },
    {
      slug: "jobs",
      label: "My Jobs",
      subtitle: "Review proposals and manage your open roles",
      icon: "brief",
    },
    {
      slug: "talent",
      label: "Find Talent",
      subtitle: "Freelancers ranked by how well they fit your job",
      icon: "search",
    },
    {
      slug: "contracts",
      label: "Contracts",
      subtitle: "Approve work and release payments",
      icon: "shield",
    },
    {
      slug: "messages",
      label: "Messages",
      subtitle: "Talk to freelancers and candidates",
      icon: "chat",
    },
    {
      slug: "payments",
      label: "Payments",
      subtitle: "Invoices, escrow and payment methods",
      icon: "money",
    },
    {
      slug: "team",
      label: "Company & Team",
      subtitle: "Invite colleagues and manage roles",
      icon: "users",
    },
    {
      slug: "security",
      label: "Security",
      subtitle: "Password, two-step verification and signed-in devices",
      icon: "lock",
    },
  ],
  freelancer: [
    {
      slug: "dashboard",
      label: "Dashboard",
      subtitle: "Here’s what’s happening with your freelance work",
      icon: "layers",
    },
    {
      slug: "jobs",
      label: "Find Work",
      subtitle: "Find projects that fit your skills.",
      icon: "search",
    },
    {
      slug: "proposals",
      label: "My Proposals",
      subtitle: "Review the proposals you’ve submitted and keep track of your applications.",
      icon: "doc",
    },
    {
      slug: "contracts",
      label: "Contracts",
      subtitle: "Access your freelance agreements and contract-related information.",
      icon: "shield",
    },
    {
      slug: "messages",
      label: "Messages",
      subtitle: "Stay in touch with clients and follow up on project discussions.",
      icon: "chat",
    },
    {
      slug: "wallet",
      label: "My Wallet",
      subtitle: "Access your wallet and payment-related information.",
      icon: "money",
    },
    {
      slug: "profile",
      label: "My Profile",
      subtitle: "Give clients a clear picture of what you bring to the table.",
      icon: "users",
    },
    {
      slug: "workspaces",
      label: "Workspaces",
      subtitle: "Tasks, files and notes for each client project",
      icon: "brief",
    },
    {
      slug: "ai",
      label: "AI Career Support",
      subtitle: "Practical help with profiles, proposals, pricing and clients",
      icon: "spark",
    },
    {
      slug: "security",
      label: "Security",
      subtitle: "Password, two-step verification and signed-in devices",
      icon: "lock",
    },
  ],
};

// Base path of each workspace
export const WORKSPACE_BASE: Record<WorkspaceKind, string> = {
  employer: "/app/employer",
  freelancer: "/app/freelancer",
};

// Route of one page: the first page is the workspace root
export function viewHref(kind: WorkspaceKind, slug: string): string {
  return slug === "dashboard" ? WORKSPACE_BASE[kind] : `${WORKSPACE_BASE[kind]}/${slug}`;
}

export interface WorkspaceNote {
  text: string;
  view: string;
  when: string;
}

export const WORKSPACE_NOTES: Record<WorkspaceKind, WorkspaceNote[]> = {
  freelancer: [
    { text: "Payline Africa invited you to an interview", view: "messages", when: "10 min ago" },
    {
      text: "New job matches your skills: UX Research for Health Booking",
      view: "jobs",
      when: "1 hr ago",
    },
    { text: "Milestone 1 payment released: $1,000", view: "wallet", when: "Yesterday" },
  ],
  employer: [
    { text: "Amina Bello accepted your interview invite", view: "messages", when: "10 min ago" },
    { text: "7 new proposals for Product Designer", view: "jobs", when: "1 hr ago" },
    { text: "Kwame Owusu submitted Milestone 2", view: "contracts", when: "Yesterday" },
  ],
};

// Where the "Switch" link in each workspace leads, and what the help card says
export const WORKSPACE_SWITCH: Record<WorkspaceKind, { href: string; short: string }> = {
  employer: { href: "/app/freelancer", short: "Switch to freelancing" },
  freelancer: { href: "/app/employer", short: "Switch to hiring" },
};

export interface WorkspaceMenuItem {
  href: string;
  label: string;
  icon: DashIconName;
}

const E = WORKSPACE_BASE.employer;
const F = WORKSPACE_BASE.freelancer;

// Account menu in the top bar: the links before the first divider
export const ACCOUNT_MENU: Record<WorkspaceKind, WorkspaceMenuItem[]> = {
  employer: [
    { href: `${E}/team`, label: "Company & Team", icon: "users" },
    { href: `${E}/post`, label: "Post a Job", icon: "flag" },
    { href: `${E}/jobs`, label: "My Jobs", icon: "doc" },
    { href: `${E}/talent`, label: "Find Talent", icon: "search" },
    { href: `${E}/contracts`, label: "Contracts", icon: "shield" },
    { href: `${E}/payments`, label: "Payments", icon: "money" },
    { href: `${E}/messages`, label: "Messages", icon: "chat" },
  ],
  freelancer: [
    { href: `${F}/profile`, label: "My Profile", icon: "users" },
    { href: `${E}/post`, label: "Post a Job", icon: "flag" },
    { href: `${E}/jobs`, label: "My Jobs", icon: "doc" },
    { href: `${F}/workspaces`, label: "Workspaces", icon: "brief" },
    { href: `${F}/proposals`, label: "Proposals", icon: "doc" },
    { href: `${F}/contracts`, label: "Contracts", icon: "shield" },
    { href: `${F}/wallet`, label: "My Wallet", icon: "money" },
    { href: `${F}/messages`, label: "Messages", icon: "chat" },
  ],
};

export interface WorkspaceChoice {
  kind: WorkspaceKind;
  name: string;
  role: string;
  initials: string;
}

// The two workspaces a person can switch between
export const WORKSPACE_CHOICES: Record<WorkspaceKind, WorkspaceChoice> = {
  employer: {
    kind: "employer",
    name: "Payline Africa",
    role: "Organisation Owner",
    initials: "PA",
  },
  freelancer: { kind: "freelancer", name: "Personal Workspace", role: "Freelancer", initials: "P" },
};

// Card at the foot of the sidebar
export const SIDEBAR_HELP: Record<
  WorkspaceKind,
  { title: string; text: string; cta: string; href: string }
> = {
  employer: {
    title: "Need help hiring?",
    text: "Our talent team can shortlist for you in 72 hours.",
    cta: "Request a shortlist →",
    href: "/talent-search",
  },
  freelancer: {
    title: "Get more matches",
    text: "Profiles at 100% get 3× more client views.",
    cta: "Complete profile →",
    href: `${F}/profile`,
  },
};
