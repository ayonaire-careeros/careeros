import type {
  ChatThread,
  DashboardPostedJob,
  DashboardProject,
  DashboardProposal,
  DashboardTalent,
  TalentStatus,
  WorkspaceData,
} from "@/types/dashboard";

// Everything in a workspace that changes while the person uses it
export interface WorkspaceState {
  saved: Record<string, boolean>;
  proposals: DashboardProposal[];
  talent: DashboardTalent[];
  postedJobs: DashboardPostedJob[];
  projects: DashboardProject[];
  threads: ChatThread[];
  selectedThread: number;
  selectedJob: string;
  security: { tfa: boolean; alerts: boolean };
}

export type WorkspaceAction =
  | { type: "toggleSaved"; id: string }
  | { type: "addProposal"; proposal: DashboardProposal }
  | { type: "setTalentStatus"; id: string; status: TalentStatus }
  | { type: "publishJob"; job: DashboardPostedJob }
  | { type: "selectJob"; id: string }
  | { type: "setTask"; project: string; index: number; done: boolean }
  | { type: "addTask"; project: string; label: string }
  | { type: "selectThread"; index: number }
  | { type: "openThread"; name: string; role: string }
  | { type: "sendMessage"; text: string }
  | { type: "reply"; thread: number; text: string }
  | { type: "toggleSecurity"; key: "tfa" | "alerts" };

export function initialState(data: WorkspaceData): WorkspaceState {
  return {
    saved: { j1: true },
    proposals: data.records.proposals,
    talent: data.records.talent,
    postedJobs: data.records.postedJobs,
    projects: data.records.projects,
    threads: data.threads,
    selectedThread: 0,
    selectedJob: data.records.postedJobs[0]?.id ?? "",
    security: { tfa: false, alerts: true },
  };
}

function updateAt<T>(list: T[], index: number, fn: (item: T) => T): T[] {
  return list.map((item, i) => (i === index ? fn(item) : item));
}

export function workspaceReducer(state: WorkspaceState, action: WorkspaceAction): WorkspaceState {
  switch (action.type) {
    case "toggleSaved":
      return { ...state, saved: { ...state.saved, [action.id]: !state.saved[action.id] } };
    case "addProposal":
      return { ...state, proposals: [action.proposal, ...state.proposals] };
    case "setTalentStatus":
      return {
        ...state,
        talent: state.talent.map((t) => (t.id === action.id ? { ...t, status: action.status } : t)),
      };
    case "publishJob":
      return {
        ...state,
        postedJobs: [action.job, ...state.postedJobs],
        selectedJob: action.job.id,
      };
    case "selectJob":
      return { ...state, selectedJob: action.id };
    case "setTask":
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.project
            ? { ...p, tasks: updateAt(p.tasks, action.index, (t) => ({ ...t, done: action.done })) }
            : p,
        ),
      };
    case "addTask":
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.project
            ? { ...p, tasks: [...p.tasks, { label: action.label, done: false }] }
            : p,
        ),
      };
    case "selectThread":
      return {
        ...state,
        selectedThread: action.index,
        threads: updateAt(state.threads, action.index, (t) => ({ ...t, unread: 0 })),
      };
    case "openThread": {
      const found = state.threads.findIndex((t) => t.name === action.name);
      if (found >= 0) {
        return {
          ...state,
          selectedThread: found,
          threads: updateAt(state.threads, found, (t) => ({ ...t, unread: 0 })),
        };
      }
      const thread: ChatThread = {
        name: action.name,
        role: action.role,
        image: "",
        unread: 0,
        messages: [],
      };
      return { ...state, threads: [thread, ...state.threads], selectedThread: 0 };
    }
    case "sendMessage":
      return {
        ...state,
        threads: updateAt(state.threads, state.selectedThread, (t) => ({
          ...t,
          messages: [...t.messages, { from: "me", text: action.text, time: "now" }],
        })),
      };
    case "reply":
      return {
        ...state,
        threads: updateAt(state.threads, action.thread, (t) => ({
          ...t,
          messages: [...t.messages, { from: "them", text: action.text, time: "now" }],
        })),
      };
    case "toggleSecurity":
      return {
        ...state,
        security: { ...state.security, [action.key]: !state.security[action.key] },
      };
  }
}

// Counts shown on the sidebar
export function sidebarBadges(
  kind: WorkspaceData["kind"],
  state: WorkspaceState,
): Record<string, number> {
  return {
    messages: state.threads.reduce((sum, t) => sum + t.unread, 0),
    proposals:
      kind === "freelancer"
        ? state.proposals.filter((p) => p.status === "Interview" || p.status === "Shortlisted")
            .length
        : 0,
    jobs: kind === "employer" ? state.postedJobs.filter((j) => j.status !== "Hired").length : 0,
  };
}
