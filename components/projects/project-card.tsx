import Link from "@/components/ui/link";
import type { Project } from "@/types/project";

// Catalogue card for one project
export const ProjectCard = ({ project }: { project: Project }) => {
  const { thumb } = project;
  return (
    <Link href={`/projects/${project.slug}`} className="ip-card">
      <div className="ip-thumb" style={{ background: thumb.background }}>
        <span className="ip-lv">{thumb.level}</span>
        <div className="ip-tt">{thumb.title}</div>
        <div className="ip-flow">
          {thumb.flow.map((f) => (
            <i key={f}>{f}</i>
          ))}
        </div>
      </div>
      <div className="ip-cb">
        <small>
          &lt;&gt; {project.area} · {project.spec}
        </small>
        <b>{thumb.title}</b>
        <p>{project.summary}</p>
        <div className="ip-meta">
          <span>Industry: {project.industry}</span>
        </div>
        <div className="fl-sk">
          {project.tools.slice(0, 4).map((t) => (
            <i key={t}>{t}</i>
          ))}
        </div>
        <div className="ip-cf">
          <span>PROJECT</span>
          <b>VIEW PROJECT →</b>
        </div>
      </div>
    </Link>
  );
};
