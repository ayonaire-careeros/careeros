import { boardsApi } from "@/lib/api/endpoints/boards";
import { internshipsApi } from "@/lib/api/endpoints/internships";
import { talentApi } from "@/lib/api/endpoints/talent";
import type { DirectoryItem, DirectorySpec } from "@/types/directory";
import { Directory } from "./directory";

async function loadItems(source: DirectorySpec["source"]): Promise<DirectoryItem[]> {
  if (source === "internships") {
    return (await internshipsApi.listInternships()).map((i) => ({
      id: i.id,
      kind: "internship",
      internship: i,
      fields: { cat: i.category },
      haystack: [i.title, i.organisation, i.category, i.description, i.tags.join(" ")]
        .join(" ")
        .toLowerCase(),
    }));
  }
  const people =
    source === "topTalent" ? await talentApi.listTopTalent() : await talentApi.listTalent();
  return people.map((t) => ({
    id: t.id,
    kind: "talent",
    talent: t,
    fields: { cat: t.category, level: t.level, type: t.engagement },
    haystack: [t.name, t.role, t.category, t.bio, t.location, t.skills.join(" ")]
      .join(" ")
      .toLowerCase(),
  }));
}

// Server wrapper: reads records through the service and hands them to the interactive list
export const DirectoryBlock = async ({ spec }: { spec: DirectorySpec }) => {
  const items = await loadItems(spec.source);
  const jobs = spec.source === "internships" ? [] : await boardsApi.listFinderJobs();
  return <Directory spec={spec} items={items} jobs={jobs} />;
};
