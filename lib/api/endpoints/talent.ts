import { talent, topTalentIds } from "@/constants/data/talent";
import type { TalentProfile } from "@/types/directory";

async function listTalent(): Promise<TalentProfile[]> {
  return talent;
}

// The highest-rated professionals, in display order
async function listTopTalent(): Promise<TalentProfile[]> {
  return topTalentIds.flatMap((id) => talent.filter((t) => t.id === id));
}

async function getTalent(id: string): Promise<TalentProfile | null> {
  return talent.find((t) => t.id === id) ?? null;
}

export const talentApi = { listTalent, listTopTalent, getTalent };
