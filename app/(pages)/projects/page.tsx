import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/animations/reveal";
import { MembershipPlans } from "@/components/projects/membership-plans";
import { ProjectCatalogue } from "@/components/projects/project-catalogue";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { projectsApi } from "@/lib/api/endpoints/projects";

export const metadata: Metadata = pageMetadata({
  title: "Industry Projects",
  description:
    "Build end-to-end projects based on real business problems, with datasets, system architecture, technical resources and live expert sessions.",
  path: "/projects",
});

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <div className="ip-h">
      <div className="eyb">{eyebrow}</div>
      <h2 className="h2">{title}</h2>
      <p className="lead" style={{ marginTop: 14 }}>
        {lead}
      </p>
    </div>
  );
}

function Numbered({
  items,
  steps,
}: {
  items: { num: string; title: string; body: string }[];
  steps?: boolean;
}) {
  return (
    <Reveal stagger className={steps ? "ip-steps" : "ip-n4"}>
      {items.map((i) => (
        <div key={i.num} className={steps ? "ip-n ip-s" : "ip-n"}>
          <em>{i.num}</em>
          <b>{i.title}</b>
          <p>{i.body}</p>
        </div>
      ))}
    </Reveal>
  );
}

export default async function ProjectsPage() {
  const [projects, page] = await Promise.all([
    projectsApi.listProjects(),
    projectsApi.getProjectsPage(),
  ]);
  const { hero, about, catalogue, featured, how, show, live, plans, learners, experience } = page;

  return (
    <div data-template="project-catalogue">
      <section className="fl-hero ip-hero">
        <div className="wrap fl-hg">
          <div>
            <div className="fl-pill">
              <i />
              {hero.pill}
            </div>
            <h1 className="fl-h1" style={{ fontSize: "clamp(40px, 5.4vw, 80px)" }}>
              {hero.titleBefore} <span className="fl-mark">{hero.titleMark}</span> {hero.titleAfter}
            </h1>
            <p className="lead fl-lead">{hero.lead}</p>
            <div className="btns" style={{ marginTop: 30 }}>
              <Button href="#catalogue">Explore Projects</Button>
              <Button variant="outline" href="#plans">
                View Membership Plans
              </Button>
            </div>
          </div>
          <div className="ip-hv" aria-hidden="true">
            <div className="ip-hc c1">
              <small>AGENTIC AI · INTERMEDIATE</small>
              <b>AI Customer Support Agent</b>
              <div className="ip-flow">
                <i>Ticket</i>
                <i>Router</i>
                <i>Tools</i>
              </div>
            </div>
            <div className="ip-hc c2">
              <small>DATA · BEGINNER</small>
              <b>Retail Sales Dashboard</b>
              <div className="ip-bars">
                {[40, 65, 50, 85, 72].map((h) => (
                  <i key={h} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="ip-hc c3">
              <small>DELIVERABLES</small>
              <span>✓ Working solution</span>
              <span>✓ GitHub repository</span>
              <span>✓ Case study</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead {...about} />
          <Numbered items={about.items} />
        </div>
      </section>

      <section className="sec cream" id="catalogue">
        <div className="wrap">
          <SectionHead {...catalogue} />
          <ProjectCatalogue projects={projects} catalogue={catalogue} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead {...featured} />
          <div className="ip-feat">
            <div className="ip-fl">
              <dl>
                {featured.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
              <Button href={`/projects/${featured.slug}`}>View Featured Project</Button>
            </div>
            <div className="ip-fr">
              <small>ARCHITECTURE PREVIEW</small>
              <div className="ip-arch">
                {featured.nodes.map((n, i) => (
                  <div key={n.step} className="contents">
                    {i > 0 && <span aria-hidden="true">→</span>}
                    <div className={n.key ? "ip-an k" : "ip-an"}>
                      <small>{n.step}</small>
                      {n.name}
                    </div>
                  </div>
                ))}
              </div>
              {/* Static markup from our own content file; `**word**` would need escaping if it came from an API */}
              <pre className="ip-code">
                {featured.code
                  .split(/<b>(.*?)<\/b>/)
                  .map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}
              </pre>
              <div className="fl-sk">
                {featured.tools.map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap">
          <SectionHead {...how} />
          <Numbered items={how.items} steps />
        </div>
      </section>

      <section className="sec ff-dk">
        <div className="wrap">
          <div className="ff-aih">
            <div>
              <div className="eyb" style={{ color: "#EDAC26" }}>
                {show.eyebrow}
              </div>
              <h2 className="h2" style={{ color: "#fff" }}>
                {show.title}
              </h2>
            </div>
            <p className="lead" style={{ color: "#C9D6C3" }}>
              {show.lead}
            </p>
          </div>
          <Reveal stagger className="ff-tools ip-show">
            {show.items.map((i) => (
              <div key={i.num} className="ff-tool">
                <em>{i.num}</em>
                <b>{i.title}</b>
                <p>{i.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead {...live} />
          <Reveal stagger className="ip-live">
            {live.items.map((i) => (
              <div key={i.num} className="ip-lv4">
                <span>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0B5224"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: i.icon }}
                  />
                </span>
                <em>{i.num}</em>
                <b>{i.title}</b>
                <p>{i.body}</p>
              </div>
            ))}
          </Reveal>
          <div className="mt-7">
            <Button href="#plans">Explore Premium Membership</Button>
          </div>
        </div>
      </section>

      <section className="sec" id="plans">
        <div className="wrap">
          <div className="ip-h" style={{ textAlign: "center", margin: "0 auto" }}>
            <div className="eyb">{plans.eyebrow}</div>
            <h2 className="h2">{plans.title}</h2>
            <p className="lead" style={{ margin: "14px auto 0" }}>
              {plans.lead}
            </p>
          </div>
          <MembershipPlans plans={plans} />
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap">
          <SectionHead {...learners} />
          <Reveal stagger className="ip-lg">
            {learners.cards.map((c) => (
              <div key={c.area} className="ip-lc">
                <div className="ip-ls" style={{ background: c.background }}>
                  <span>Project screenshot</span>
                </div>
                <div className="ip-lb">
                  <div className="ip-lh">
                    <span className="ip-la">[ ]</span>
                    <div>
                      <b>[Learner Name]</b>
                      <small>{c.area}</small>
                    </div>
                  </div>
                  <b className="ip-lt">[Project Title]</b>
                  <p>[Short project overview]</p>
                  <div className="fl-sk">
                    <i>[Tech stack]</i>
                  </div>
                  <div className="ip-ll">
                    <span>GitHub ↗</span>
                    <span>Live demo ↗</span>
                    <span>Case study ↗</span>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
          <p className="fl-note" style={{ marginTop: 12 }}>
            {learners.note}
          </p>
          <div className="mt-6">
            <Button href="#catalogue">Explore Learner Projects</Button>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead {...experience} />
          <Numbered items={experience.items} steps />
          <p className="ip-disc" style={{ textAlign: "left" }}>
            {experience.disclaimer}
          </p>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap grid items-start gap-12 min-[901px]:grid-cols-[0.8fr_1.2fr]">
          <div className="min-[901px]:sticky min-[901px]:top-[120px]">
            <h2 className="h2">{page.faq.title}</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              {page.faq.lead}
            </p>
            <div className="btns">
              <Button variant="outline" href="/contact">
                Contact Us
              </Button>
            </div>
          </div>
          <Accordion items={page.faq.items} defaultValue="q1" />
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="ip-final">
            <h2 className="h2">{page.final.title}</h2>
            <p>{page.final.lead}</p>
            <div className="btns" style={{ justifyContent: "center", marginTop: 0 }}>
              <Button variant="yellow" href="#catalogue">
                Explore Projects
              </Button>
              <Button variant="ghost" href="#plans">
                View Membership Plans
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
