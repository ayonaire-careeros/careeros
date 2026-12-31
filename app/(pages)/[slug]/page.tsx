import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { PageRenderer } from "@/components/blocks/page-renderer";
import { pagesApi } from "@/lib/api/endpoints/pages";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return pagesApi.getPageSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = await pagesApi.findPage(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.description, path: `/${slug}` });
}

export default async function TemplatedPage({ params }: Params) {
  const { slug } = await params;
  const page = await pagesApi.getPage(slug);
  return (
    <div data-template={page.template}>
      <JsonLd data={breadcrumbSchema([{ name: page.title, path: `/${slug}` }])} />
      <PageRenderer page={page} />
    </div>
  );
}
