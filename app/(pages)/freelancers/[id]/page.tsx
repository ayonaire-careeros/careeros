import type { Metadata } from "next";
import { FreelancerPageContent } from "@/components/profile/freelancer-page-content";
import { pageMetadata } from "@/lib/seo";
import { freelancersApi } from "@/lib/api/endpoints/freelancers";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await freelancersApi.listFreelancerIds()).map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const profile = await freelancersApi.getFreelancerProfile(id);
  if (!profile) return {};
  return pageMetadata({
    title: `${profile.name} · ${profile.role}`,
    description: profile.bio,
    path: `/freelancers/${id}`,
  });
}

export default async function FreelancerPage({ params }: PageProps) {
  const { id } = await params;
  return <FreelancerPageContent id={id} />;
}
