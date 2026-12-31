import Link from "@/components/ui/link";
import { notFound } from "next/navigation";
import { FreelancerProfileView } from "@/components/profile/freelancer-profile-view";
import { JsonLd } from "@/components/seo/json-ld";
import { boardsApi } from "@/lib/api/endpoints/boards";
import { freelancersApi } from "@/lib/api/endpoints/freelancers";
import { breadcrumbSchema } from "@/lib/seo";

// Public freelancer profile with breadcrumb
export const FreelancerPageContent = async ({ id }: { id: string }) => {
  const profile = await freelancersApi.getFreelancerProfile(id);
  if (!profile) notFound();
  const [similar, jobs] = await Promise.all([
    freelancersApi.getSimilarFreelancers(profile),
    boardsApi.listFinderJobs(),
  ]);
  return (
    <div data-template="freelancer-profile" data-board>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Find Talent", path: "/find-talent" },
          { name: profile.name, path: `/freelancers/${id}` },
        ])}
      />
      <section className="pf">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> <span>/</span> <Link href="/find-talent">Find Talent</Link>{" "}
            <span>/</span> <b>{profile.name}</b>
          </div>
          <FreelancerProfileView profile={profile} similar={similar} jobs={jobs} />
        </div>
      </section>
    </div>
  );
};
