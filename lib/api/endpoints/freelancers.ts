import { freelancerProfiles } from "@/constants/data/freelancer-profiles";
import type { FreelancerProfile } from "@/types/profile";

async function listFreelancerIds(): Promise<string[]> {
  return freelancerProfiles.map((p) => p.id);
}

async function getFreelancerProfile(id: string): Promise<FreelancerProfile | undefined> {
  return freelancerProfiles.find((p) => p.id === id);
}

// Up to `limit` other freelancers: the same category first, then the rest
async function getSimilarFreelancers(
  profile: FreelancerProfile,
  limit = 3,
): Promise<FreelancerProfile[]> {
  const others = freelancerProfiles.filter((p) => p.id !== profile.id);
  const same = others.filter((p) => p.category === profile.category);
  const rest = others.filter((p) => p.category !== profile.category);
  return [...same, ...rest].slice(0, limit);
}

export const freelancersApi = { listFreelancerIds, getFreelancerProfile, getSimilarFreelancers };
