import type { Metadata } from "next";
import { FreelancerPageContent } from "@/components/profile/freelancer-page-content";
import { freelancersApi } from "@/lib/api/endpoints/freelancers";
import { pageMetadata } from "@/lib/seo";

// The profile the design shows when no freelancer is named
const DEFAULT_ID = "tunde-adeyemi";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await freelancersApi.getFreelancerProfile(DEFAULT_ID);
  if (!profile) return {};
  return pageMetadata({
    title: `${profile.name} · ${profile.role}`,
    description: profile.bio,
    // Same content as the named profile, so search engines index only that one
    path: `/freelancers/${DEFAULT_ID}`,
  });
}

export default function FreelancerDefaultPage() {
  return <FreelancerPageContent id={DEFAULT_ID} />;
}
