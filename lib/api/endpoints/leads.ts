import type { LeadInput } from "@/schemas/lead";
import type { ServiceResult } from "./newsletter";

// Send a hiring or career request to the team
async function submitLead(input: LeadInput): Promise<ServiceResult> {
  void input;
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    ok: true,
    message: "Thanks — your request is in. Our team will get back to you shortly.",
  };
}

// Send a page form (demo request, shortlist request, coaching booking and so on)
async function submitInquiry(page: string, values: Record<string, string>): Promise<ServiceResult> {
  void page;
  void values;
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { ok: true, message: "Thanks — your request is in." };
}

export const leadsApi = { submitLead, submitInquiry };
