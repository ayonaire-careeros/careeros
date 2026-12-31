"use client";

import { Bt, Pill, Progress } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

export const FreelancerContract = () => {
  const { contract: C } = useWorkspace().data.account;
  const { openModal, closeModal, toast } = useWorkspace();

  function submitWork() {
    openModal(
      <>
        <ModalTitle sub="Onboarding & wallet redesign · $1,400">Submit milestone 2</ModalTitle>
        <div className="fld">
          <label htmlFor="wn">Message to client</label>
          <textarea
            id="wn"
            className="in"
            defaultValue="Milestone 2 is ready: redesigned onboarding (6 screens) and wallet (9 screens), with a clickable prototype link."
          />
        </div>
        <div className="fld">
          <label htmlFor="wf">Files</label>
          <label
            className="empty"
            htmlFor="wf"
            style={{ padding: 18, display: "block", cursor: "pointer" }}
          >
            <p style={{ margin: 0 }}>
              Drop files here or <b style={{ color: "#0B5224" }}>browse</b>
            </p>
            <input id="wf" type="file" multiple className="ap-vh" />
          </label>
        </div>
        <div className="mf">
          <Bt tone="outline" onClick={closeModal}>
            Cancel
          </Bt>
          <Bt
            onClick={() => {
              closeModal();
              toast("Work submitted. Payline Africa has 7 days to review.");
            }}
          >
            Submit for review
          </Bt>
        </div>
      </>,
    );
  }

  return (
    <div className="g g21">
      <div className="cd">
        <div className="sp" style={{ margin: 0 }}>
          <div>
            <h3 style={{ display: "block" }}>{C.title}</h3>
            <div className="mut">{C.meta}</div>
          </div>
          <Pill tone="d" label="In progress" />
        </div>
        <div
          style={{
            margin: "16px 0 6px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 13.5,
          }}
        >
          <span className="mut">Progress</span>
          <b style={{ color: "#0B5224" }}>{C.progressLabel}</b>
        </div>
        <Progress value={C.progress} />
        <div style={{ marginTop: 14 }}>
          {C.milestones.map((m, i) => (
            <div
              key={m.label}
              className={`ms ${m.state === "done" ? "dn" : m.state === "current" ? "cur" : ""}`}
            >
              <span>{m.state === "done" ? "✓" : i + 1}</span>
              <div>
                <b>{m.label}</b>
                <small>{m.detail}</small>
              </div>
              {m.state === "current" ? (
                <Bt small tone="yellow" onClick={submitWork}>
                  Submit work
                </Bt>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div className="g" style={{ alignContent: "start" }}>
        <div className="cd">
          <h3>Contract details</h3>
          {C.details.map((d) => (
            <div className="li" key={d.label}>
              <div>
                <small>{d.label}</small>
                <b>{d.value}</b>
              </div>
            </div>
          ))}
          <div className="li">
            <div>
              <small>{C.agreement.label}</small>
              <b>{C.agreement.value}</b>
            </div>
            <Bt small tone="ghost" onClick={() => toast("Agreement PDF opened (sample)")}>
              View
            </Bt>
          </div>
        </div>
        <div className="cd">
          <h3>Completed</h3>
          {C.completed.map((c) => (
            <div className="li" key={c.title}>
              <div>
                <b>{c.title}</b>
                <small>{c.meta}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
