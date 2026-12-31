"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { viewHref } from "@/constants/dashboard";
import type { DashboardTalent } from "@/types/dashboard";
import {
  Avatar,
  Bt,
  BtLink,
  Chips,
  EmptyState,
  FitBadge,
  Pill,
} from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

const MAIN_JOB = "e1";
const E = (slug: string) => viewHref("employer", slug);
const CARD_SKILLS = ["Figma", "UI/UX", "Prototyping", "Design Systems"];

type Tab = "all" | "short" | "hired";
const TABS: { id: Tab; label: string }[] = [
  { id: "all", label: "All proposals" },
  { id: "short", label: "Shortlisted" },
  { id: "hired", label: "Hired" },
];

function HireForm({ person }: { person: DashboardTalent }) {
  const { dispatch, closeModal, toast } = useWorkspace();
  const [plan, setPlan] = useState("By milestone");
  return (
    <>
      <ModalTitle sub={`Product Designer for Fintech Mobile App · bid ${person.bid}`}>
        Hire {person.name}
      </ModalTitle>
      <div className="fld">
        <span
          id="hp-l"
          style={{ display: "block", fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}
        >
          Payment
        </span>
        <div className="seg" role="radiogroup" aria-labelledby="hp-l">
          {["By milestone", "Fixed, one payment", "Hourly"].map((p) => (
            <label key={p}>
              <input type="radio" name="hp" checked={plan === p} onChange={() => setPlan(p)} />
              <span>{p}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="fld">
        <label htmlFor="m1">First milestone</label>
        <input id="m1" className="in" defaultValue="Audit & usability test · $1,000" />
      </div>
      <p className="mut">
        The first milestone is funded into escrow and only released when you approve the work.
      </p>
      <div className="mf">
        <Bt tone="outline" onClick={closeModal}>
          Cancel
        </Bt>
        <Bt
          tone="yellow"
          onClick={() => {
            dispatch({ type: "setTalentStatus", id: person.id, status: "Hired" });
            closeModal();
            toast(`Offer sent to ${person.name}. You’ll be notified when they accept.`);
          }}
        >
          Send offer
        </Bt>
      </div>
    </>
  );
}

function ProposalCard({ person }: { person: DashboardTalent }) {
  const { dispatch, toast, openModal } = useWorkspace();
  const router = useRouter();
  const moved = person.status === "Shortlisted" || person.status === "Interview";
  return (
    <div className="tc">
      <div className="top">
        <Avatar name={person.name} image={person.image} />
        <div>
          <b>{person.name}</b>
          <small>
            {person.role} · {person.location} · ★ {person.rating}
          </small>
        </div>
        <FitBadge value={person.fit} label="FIT" />
      </div>
      <p>“{person.cover}”</p>
      <Chips items={person.skills} highlight={CARD_SKILLS} />
      <div className="acts">
        <b style={{ color: "#0B5224" }}>{person.bid}</b>
        <span className="mut">bid</span>
        <Pill status={person.status} />
        <span style={{ flex: 1 }} />
        {person.status === "Hired" ? (
          <Pill tone="d" label="Hired" />
        ) : (
          <>
            <Bt
              small
              tone="ghost"
              onClick={() => {
                dispatch({ type: "openThread", name: person.name, role: "Freelancer" });
                router.push(E("messages"));
              }}
            >
              Message
            </Bt>
            {moved ? null : (
              <Bt
                small
                tone="outline"
                onClick={() => {
                  dispatch({ type: "setTalentStatus", id: person.id, status: "Shortlisted" });
                  toast(`${person.name} shortlisted`);
                }}
              >
                Shortlist
              </Bt>
            )}
            <Bt small onClick={() => openModal(<HireForm person={person} />)}>
              Hire
            </Bt>
          </>
        )}
      </div>
    </div>
  );
}

export const MyJobs = () => {
  const { state, dispatch, openModal, closeModal, toast } = useWorkspace();
  const [tab, setTab] = useState<Tab>("all");
  const jobs = state.postedJobs;
  const job = jobs.find((j) => j.id === state.selectedJob) ?? jobs[0];
  if (!job) return null;

  const main = job.id === MAIN_JOB;
  const people = state.talent.filter(
    (t) =>
      tab === "all" ||
      (tab === "short" && (t.status === "Shortlisted" || t.status === "Interview")) ||
      (tab === "hired" && t.status === "Hired"),
  );
  const counts = [
    { label: "Proposals", value: job.proposals },
    {
      label: "Shortlisted",
      value: main
        ? state.talent.filter((t) => t.status === "Shortlisted" || t.status === "Interview").length
        : job.shortlisted,
    },
    { label: "Interviews", value: main ? 1 : 0 },
    {
      label: "Hired",
      value: main ? state.talent.filter((t) => t.status === "Hired").length : job.hired,
    },
  ];

  function closeJob() {
    openModal(
      <>
        <ModalTitle sub="Freelancers won’t be able to send new proposals. You can still message and hire people who already applied.">
          Close this job?
        </ModalTitle>
        <div className="mf">
          <Bt tone="outline" onClick={closeModal}>
            Keep open
          </Bt>
          <Bt
            onClick={() => {
              closeModal();
              toast("Job closed to new proposals");
            }}
          >
            Close job
          </Bt>
        </div>
      </>,
    );
  }

  return (
    <div className="g g12">
      <div className="cd" style={{ padding: 12, alignSelf: "start" }}>
        <div className="mut" style={{ padding: "8px 10px" }}>
          {jobs.length} jobs
        </div>
        {jobs.map((x) => (
          <button
            type="button"
            key={x.id}
            aria-current={x.id === job.id}
            onClick={() => {
              dispatch({ type: "selectJob", id: x.id });
              setTab("all");
            }}
            style={{
              width: "100%",
              textAlign: "left",
              border: 0,
              cursor: "pointer",
              padding: 12,
              borderRadius: 14,
              marginBottom: 4,
              background: x.id === job.id ? "#F4F1E4" : "none",
            }}
          >
            <b style={{ display: "block", color: "#0B5224", fontSize: 14.5 }}>{x.title}</b>
            <span
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                marginTop: 6,
                fontSize: 13,
                color: "#5F6C60",
              }}
            >
              <Pill status={x.status} />
              {x.proposals} proposals
            </span>
          </button>
        ))}
        <BtLink small tone="outline" href={E("post")} className="wide">
          + Post a New Job
        </BtLink>
      </div>

      <div>
        <div className="cd" style={{ marginBottom: 16 }}>
          <div className="sp" style={{ margin: 0 }}>
            <div>
              <h2 style={{ display: "block", fontSize: 20 }}>{job.title}</h2>
              <div className="mut">
                {job.pay} · Posted {job.posted}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Bt small tone="outline" onClick={() => toast("Job edited (sample)")}>
                Edit job
              </Bt>
              <Bt small tone="ghost" onClick={closeJob}>
                Close job
              </Bt>
            </div>
          </div>
          <div className="g g4" style={{ marginTop: 16, gap: 10 }}>
            {counts.map((c) => (
              <div key={c.label} style={{ padding: 12, borderRadius: 14, background: "#F6F4EC" }}>
                <small className="mut">{c.label}</small>
                <b style={{ display: "block", fontSize: 22, color: "#0B5224" }}>{c.value}</b>
              </div>
            ))}
          </div>
        </div>

        {main ? (
          <>
            <div className="sp">
              <div className="tabs">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={tab === t.id ? "on" : undefined}
                    onClick={() => setTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <span className="mut">Sorted by fit score</span>
            </div>
            <div className="g">
              {people.length ? (
                people.map((t) => <ProposalCard key={t.id} person={t} />)
              ) : (
                <EmptyState
                  icon="users"
                  title="No one here yet"
                  text="Shortlist or hire from All proposals and they’ll appear here."
                />
              )}
            </div>
          </>
        ) : (
          <EmptyState
            icon="doc"
            title={job.proposals ? "Proposals are being reviewed" : "Waiting for proposals"}
            text={
              job.proposals
                ? "Open the Product Designer job to try the full proposal review, shortlist and hire flow in this sample."
                : "We’ve notified matching freelancers. Proposals usually start arriving within a few hours."
            }
            action={
              <Bt onClick={() => dispatch({ type: "selectJob", id: MAIN_JOB })}>Open sample job</Bt>
            }
          />
        )}
      </div>
    </div>
  );
};
