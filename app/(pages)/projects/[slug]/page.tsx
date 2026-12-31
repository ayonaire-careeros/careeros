import Link from "@/components/ui/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectDetail } from "@/components/projects/project-detail";
import { projectsApi } from "@/lib/api/endpoints/projects";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsApi.getProjectSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await projectsApi.findProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.lead,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = await projectsApi.findProject(slug);
  if (!project) notFound();
  const related = await projectsApi.listRelatedProjects(project);
  return (
    <div data-template="project-detail">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Industry Projects", path: "/projects" },
          { name: project.title, path: `/projects/${slug}` },
        ])}
      />
      <section className="pd bg-white">
        <Container>
          <ProjectDetail project={project} />
        </Container>
      </section>
      {related.length > 0 && (
        <section className="bg-cream py-16 min-[701px]:py-24">
          <Container>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-green text-title m-0">More {project.area} projects</h2>
              <Link href="/projects#catalogue" className="text-green text-[15px] font-semibold">
                See all projects →
              </Link>
            </div>
            <div className="grid gap-[18px] min-[701px]:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
