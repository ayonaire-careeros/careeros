import {
  dashboardRecords,
  employerThreads,
  employerUser,
  freelancerThreads,
  freelancerUser,
} from "@/constants/data/dashboard";
import * as sample from "@/constants/dashboard-copy";
import type { WorkspaceData, WorkspaceKind } from "@/types/dashboard";

// Records for one workspace
async function getWorkspace(kind: WorkspaceKind): Promise<WorkspaceData> {
  const account = {
    contract: sample.FREELANCER_CONTRACT,
    employerContracts: sample.EMPLOYER_CONTRACTS,
    activity: sample.EMPLOYER_ACTIVITY,
    wallet: sample.WALLET,
    invoices: sample.INVOICES,
    payments: sample.PAYMENTS,
    profile: sample.PROFILE,
    team: sample.TEAM,
    company: sample.COMPANY,
    sessions: sample.SESSIONS,
    accountEmail: sample.ACCOUNT_EMAIL,
  };
  return kind === "employer"
    ? { kind, user: employerUser, records: dashboardRecords, threads: employerThreads, account }
    : {
        kind,
        user: freelancerUser,
        records: dashboardRecords,
        threads: freelancerThreads,
        account,
      };
}

export const dashboardApi = { getWorkspace };
