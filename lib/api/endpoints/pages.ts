import { notFound } from "next/navigation";
import { pageLoaders } from "@/constants/pages";
import type { PageContent } from "@/types/page";

// Slugs of every templated page, for static generation and the sitemap
function getPageSlugs(): string[] {
  return Object.keys(pageLoaders);
}

// Loads one templated page by slug, or null if there is none
async function findPage(slug: string): Promise<PageContent | null> {
  const load = pageLoaders[slug];
  if (!load) return null;
  return (await load()).page;
}

// Same as findPage but ends in the 404 page
async function getPage(slug: string): Promise<PageContent> {
  const page = await findPage(slug);
  if (!page) notFound();
  return page;
}

export const pagesApi = { getPageSlugs, findPage, getPage };
