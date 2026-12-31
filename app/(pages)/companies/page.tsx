import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CompanyExplorer } from "@/components/boards/company-explorer";
import { boardsApi } from "@/lib/api/endpoints/boards";

export const metadata: Metadata = pageMetadata({
  title: "Explore Companies",
  description:
    "Explore companies hiring on Cavaliers OS. See the team, the work and the pay before you apply.",
  path: "/companies",
});

export default async function CompaniesPage() {
  const companies = await boardsApi.listCompanies();
  return (
    <div data-template="company-explorer" data-board>
      <CompanyExplorer companies={companies} />
    </div>
  );
}
