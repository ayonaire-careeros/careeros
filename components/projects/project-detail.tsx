"use client";

import { Fragment, type CSSProperties } from "react";
import * as Tabs from "@/components/ui/tab-parts";
import Link from "@/components/ui/link";
import { PageIcon } from "@/components/blocks/shared";
import { Button } from "@/components/ui/button";
import type { OverviewSection, Project } from "@/types/project";

const check = (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-sage mt-0.5 flex-none"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="pd-list">
      {items.map((i) => (
        <li key={i}>
          {check}
          {i}
        </li>
      ))}
    </ul>
  );
}

function Section({ s }: { s: OverviewSection }) {
  return (
    <>
      <h2>{s.title}</h2>
      {s.kind === "list" ? (
        <CheckList items={s.items} />
      ) : (
        <div className="arch">
          <div
            className="arch-flow"
            style={s.phoneWidth ? ({ "--flow": `${s.phoneWidth}px` } as CSSProperties) : undefined}
          >
            {s.nodes.map((n, i) => (
              <Fragment key={n.name}>
                <div className={n.key ? "arch-node k" : "arch-node"}>
                  <small>{n.step}</small>
                  <b>{n.name}</b>
                </div>
                {i < s.nodes.length - 1 && (
                  <span aria-hidden="true" className="arch-arr">
                    →
                  </span>
                )}
              </Fragment>
            ))}
          </div>
          <div className="arch-ops">
            {s.ops.map((o) => (
              <span key={o}>{o}</span>
            ))}
          </div>
          <p className="arch-cap">{s.caption}</p>
        </div>
      )}
    </>
  );
}

const tabs = ["overview", "prereq", "plan"] as const;

// Detail page body for one project: tabs, instructor and the membership panel
export const ProjectDetail = ({ project }: { project: Project }) => {
  const m = project.membership;
  return (
    <div className="pd-grid">
      <div className="min-w-0">
        <Link href="/projects#catalogue" className="pd-back">
          ← Back to Projects
        </Link>
        <div className="pd-tags">
          {project.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <h1 className="m-0 font-semibold">{project.title}</h1>
        <p className="lead text-lead">{project.lead}</p>
        <div className="pd-meta">
          {project.meta.map((x) => (
            <span key={x.text}>
              <PageIcon name={x.icon ?? undefined} size={18} className="text-sage" />
              {x.text}
            </span>
          ))}
        </div>
        <div className="cchips" style={{ marginTop: 20 }}>
          {project.tools.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <Tabs.Root defaultValue="overview">
          <Tabs.List aria-label="Project details" className="pd-tabs">
            {tabs.map((value, i) => (
              <Tabs.Trigger key={value} value={value}>
                {project.tabs[i]}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <Tabs.Content value="overview">
            {project.overview.map((s) => (
              <Section key={s.title} s={s} />
            ))}
          </Tabs.Content>
          <Tabs.Content value="prereq">
            <h2>{project.prerequisites.title}</h2>
            <CheckList items={project.prerequisites.items} />
          </Tabs.Content>
          <Tabs.Content value="plan">
            <h2>{project.plan.title}</h2>
            <div className="cur">
              {project.plan.steps.map((s) => (
                <div key={s.num}>
                  <i>{s.num}</i>
                  <span>{s.title}</span>
                  <small>{s.sessions}</small>
                </div>
              ))}
            </div>
          </Tabs.Content>
        </Tabs.Root>

        <div className="instr">
          <div className="text-cream grid size-[52px] flex-none place-items-center rounded-full bg-linear-135 from-[#0B5224] to-[#55834C] text-[17px] font-semibold">
            {project.instructor.initials}
          </div>
          <div>
            <small>PROJECT INSTRUCTOR</small>
            <b>{project.instructor.name}</b>
            <p className="text-muted m-0 text-[13.5px]">{project.instructor.role}</p>
          </div>
          <em>{project.instructor.experience}</em>
        </div>
      </div>

      <aside className="pd-side">
        <div className="pd-shot">
          <pre>
            <RichCode text={project.code} />
          </pre>
        </div>
        <div className="pd-body">
          <h3 className="m-0 font-semibold">{m.title}</h3>
          <p>{m.text}</p>
          <div className="pd-pr">
            <b>{m.price}</b>
            <span>{m.per}</span>
          </div>
          <Button
            href={m.cta.href}
            variant="green"
            arrow
            className="mt-[22px] w-full justify-between"
          >
            {m.cta.label}
          </Button>
          <Link href={m.alt.href} className="pd-alt">
            {m.alt.label}
          </Link>
          <div className="pd-rows">
            {project.facts.map((f) => (
              <div key={f.label}>
                <span>{f.label}</span>
                <b>{f.value}</b>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

// Code panel text where **words** are highlighted
function RichCode({ text }: { text: string }) {
  return (
    <code>
      {text.split("**").map((chunk, i) =>
        i % 2 === 1 ? (
          <b key={i} className="text-yellow">
            {chunk}
          </b>
        ) : (
          chunk
        ),
      )}
    </code>
  );
}
