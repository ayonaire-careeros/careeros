import type { MetadataRoute } from "next";
import { SITE_URL, STATIC_ROUTES } from "@/lib/site";
import { freelancersApi } from "@/lib/api/endpoints/freelancers";
import { pagesApi } from "@/lib/api/endpoints/pages";
import { projectsApi } from "@/lib/api/endpoints/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    ...STATIC_ROUTES,
    ...pagesApi.getPageSlugs().map((s) => `/${s}`),
    ...projectsApi.getProjectSlugs().map((s) => `/projects/${s}`),
    ...(await freelancersApi.listFreelancerIds()).map((id) => `/freelancers/${id}`),
  ];
  return [...new Set(paths)].map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    priority: path === "/" ? 1 : 0.7,
  }));
}
