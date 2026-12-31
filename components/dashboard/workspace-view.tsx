"use client";

import type { ComponentType } from "react";
import type { WorkspaceKind } from "@/types/dashboard";
import { AiSupport } from "@/components/dashboard/views/ai-support";
import { EmployerContracts } from "@/components/dashboard/views/employer-contracts";
import { EmployerDashboard } from "@/components/dashboard/views/employer-dashboard";
import { FindTalent } from "@/components/dashboard/views/find-talent";
import { FindWork } from "@/components/dashboard/views/find-work";
import { FreelancerContract } from "@/components/dashboard/views/freelancer-contract";
import { FreelancerDashboard } from "@/components/dashboard/views/freelancer-dashboard";
import { Messages } from "@/components/dashboard/views/messages";
import { MyJobs } from "@/components/dashboard/views/my-jobs";
import { Payments } from "@/components/dashboard/views/payments";
import { PostJob } from "@/components/dashboard/views/post-job";
import { Profile } from "@/components/dashboard/views/profile";
import { Proposals } from "@/components/dashboard/views/proposals";
import { Security } from "@/components/dashboard/views/security";
import { Team } from "@/components/dashboard/views/team";
import { Wallet } from "@/components/dashboard/views/wallet";
import { Workspaces } from "@/components/dashboard/views/workspaces";

const VIEWS: Record<WorkspaceKind, Record<string, ComponentType>> = {
  employer: {
    dashboard: EmployerDashboard,
    post: PostJob,
    jobs: MyJobs,
    talent: FindTalent,
    contracts: EmployerContracts,
    messages: Messages,
    payments: Payments,
    team: Team,
    security: Security,
  },
  freelancer: {
    dashboard: FreelancerDashboard,
    jobs: FindWork,
    proposals: Proposals,
    contracts: FreelancerContract,
    messages: Messages,
    wallet: Wallet,
    profile: Profile,
    workspaces: Workspaces,
    ai: AiSupport,
    security: Security,
  },
};

export const WorkspaceView = ({ kind, view }: { kind: WorkspaceKind; view: string }) => {
  const View = VIEWS[kind][view];
  return View ? <View /> : null;
};
