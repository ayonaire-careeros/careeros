"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { HIGHLIGHT_SKILLS } from "@/constants/dashboard-copy";
import { viewHref } from "@/constants/dashboard";
import type { DashboardJob } from "@/types/dashboard";
import { DashIcon } from "@/components/dashboard/icons";
import { Bt, Chips, FitBadge } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

// Job as a freelancer sees it: match score, facts, save and apply
export const JobCard = ({ job }: { job: DashboardJob }) => {
  const { state, dispatch, toast, openModal } = useWorkspace();
  const saved = Boolean(state.saved[job.id]);

  return (
    <article className="job">
      <div>
        <h4>{job.title}</h4>
        <div className="co">
          {job.company} · {job.category}
        </div>
      </div>
      <FitBadge value={job.fit} label="MATCH" />
      <div className="facts">
        <span className="pay">{job.pay}</span>
        <span>{job.type}</span>
        <span>{job.level}</span>
      </div>
      <p>{job.description}</p>
      <Chips items={job.skills} highlight={HIGHLIGHT_SKILLS} style={{ gridColumn: "1 / -1" }} />
      <div className="acts">
        <small className="jmeta">
          Posted {job.posted} · {job.proposals} proposals
        </small>
        <Bt small onClick={() => openModal(<ProposalForm job={job} />)}>
          Submit Proposal
        </Bt>
        <Bt small tone="outline" onClick={() => openModal(<JobDetails job={job} />)}>
          View Details
        </Bt>
        <button
          type="button"
          className={saved ? "save on" : "save"}
          aria-label={saved ? "Remove from saved" : "Save job"}
          aria-pressed={saved}
          onClick={() => {
            dispatch({ type: "toggleSaved", id: job.id });
            toast(saved ? "Removed from saved jobs" : "Job saved");
          }}
        >
          <DashIcon name="bookmark" />
        </button>
      </div>
    </article>
  );
};

function JobDetails({ job }: { job: DashboardJob }) {
  const { openModal, closeModal } = useWorkspace();
  return (
    <>
      <ModalTitle sub={`${job.company} · ${job.pay} · ${job.type} · ${job.level}`}>
        {job.title}
      </ModalTitle>
      <p>{job.description}</p>
      <h4 style={{ color: "#0B5224", margin: "16px 0 8px" }}>Skills required</h4>
      <Chips items={job.skills} />
      <h4 style={{ color: "#0B5224", margin: "16px 0 8px" }}>About the client</h4>
      <p className="mut">Payment verified · 4.9 rating from 11 freelancers · Lagos, Nigeria</p>
      <div className="mf" style={{ marginTop: 18 }}>
        <Bt tone="outline" onClick={closeModal}>
          Close
        </Bt>
        <Bt onClick={() => openModal(<ProposalForm job={job} />)}>Submit Proposal</Bt>
      </div>
    </>
  );
}

const DURATIONS = ["Less than 1 month", "1 to 3 months", "3 to 6 months"];

function draftFor(job: DashboardJob): string {
  return `Hi ${job.company} team,\n\nI’m a product designer with 6 years in fintech and health products. For "${job.title}", I’d start with a short audit and a usability test with five users, then redesign the key flows in Figma with a documented component set.\n\nRelevant work: wallet redesign for Cowry Bank (transfer drop-off down 18%).\n\nHappy to share the case study on a call.\n\nAmina`;
}

export const ProposalForm = ({ job }: { job: DashboardJob }) => {
  const { dispatch, toast, closeModal } = useWorkspace();
  const router = useRouter();
  const [cover, setCover] = useState("");
  const [bid, setBid] = useState("3200");
  const [duration, setDuration] = useState(DURATIONS[1]);
  const [error, setError] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!cover.trim()) {
      setError(true);
      toast("Add a cover letter before sending");
      return;
    }
    dispatch({
      type: "addProposal",
      proposal: {
        job: job.title,
        company: job.company,
        bid: `$${bid}`,
        sent: "Today",
        status: "Submitted",
      },
    });
    closeModal();
    toast(`Proposal sent to ${job.company}`);
    router.push(viewHref("freelancer", "proposals"));
  }

  return (
    <>
      <ModalTitle sub={`${job.title} · ${job.company}`}>Submit a proposal</ModalTitle>
      <form onSubmit={submit} noValidate>
        <div className="fld">
          <label htmlFor="cl">Cover letter</label>
          <textarea
            id="cl"
            className="in"
            required
            value={cover}
            aria-invalid={error}
            style={error ? { borderColor: "#C0462E" } : undefined}
            placeholder="Explain how your experience fits the client’s needs."
            onChange={(e) => {
              setCover(e.target.value);
              setError(false);
            }}
          />
          <Bt
            small
            tone="ghost"
            style={{ marginTop: 6 }}
            onClick={() => {
              setCover(draftFor(job));
              setError(false);
              toast("Draft added. Edit it so it sounds like you.");
            }}
          >
            <DashIcon name="spark" size={16} /> Draft with AI
          </Bt>
        </div>
        <div className="g g2" style={{ gap: 14 }}>
          <div className="fld">
            <label htmlFor="bid">Your bid ($)</label>
            <input
              id="bid"
              className="in"
              inputMode="numeric"
              value={bid}
              onChange={(e) => setBid(e.target.value.replace(/[^\d]/g, ""))}
            />
          </div>
          <div className="fld">
            <label htmlFor="dur">Delivery time</label>
            <select
              id="dur"
              className="in"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              {DURATIONS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mf">
          <Bt tone="outline" onClick={closeModal}>
            Cancel
          </Bt>
          <Bt type="submit">Send proposal</Bt>
        </div>
      </form>
    </>
  );
};
