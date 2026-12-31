import type { NewsletterInput } from "@/schemas/newsletter";

export interface ServiceResult {
  ok: boolean;
  message: string;
}

// Subscribe an email to updates
async function subscribeToNewsletter(input: NewsletterInput): Promise<ServiceResult> {
  void input;
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { ok: true, message: "Thanks, you are on the list" };
}

export const newsletterApi = { subscribeToNewsletter };
