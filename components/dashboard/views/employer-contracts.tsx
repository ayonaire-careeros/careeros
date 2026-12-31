"use client";

import { useRouter } from "next/navigation";
import { viewHref } from "@/constants/dashboard";
import { Avatar, Bt, Pill, Progress } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

export const EmployerContracts = () => {
  const { employerContracts: EMPLOYER_CONTRACTS } = useWorkspace().data.account;
  const { dispatch, openModal, closeModal, toast } = useWorkspace();
  const router = useRouter();

  function approve() {
    openModal(
      <>
        <ModalTitle sub="The funds held in escrow will be released to the freelancer. This can’t be undone.">
          Approve and release payment?
        </ModalTitle>
        <div className="mf">
          <Bt tone="outline" onClick={closeModal}>
            Cancel
          </Bt>
          <Bt
            onClick={() => {
              closeModal();
              toast("Payment released. Receipt sent to your email.");
            }}
          >
            Approve & release
          </Bt>
        </div>
      </>,
    );
  }

  return (
    <div className="g g2">
      {EMPLOYER_CONTRACTS.map((c) => (
        <div className="cd" key={c.title}>
          <div className="li" style={{ paddingTop: 0 }}>
            <Avatar name={c.person} image={c.image} />
            <div>
              <b>{c.title}</b>
              <small>
                {c.person} · {c.terms}
              </small>
            </div>
            <Pill tone="g" label="Active" />
          </div>
          <div
            style={{
              margin: "14px 0 6px",
              display: "flex",
              justifyContent: "space-between",
              fontSize: 13.5,
            }}
          >
            <span className="mut">{c.stage}</span>
            <b style={{ color: "#0B5224" }}>{c.progress}%</b>
          </div>
          <Progress value={c.progress} />
          <div className="ms cur" style={{ marginTop: 12 }}>
            <span>!</span>
            <div>
              <b>Needs your review</b>
              <small>{c.review}</small>
            </div>
          </div>
          <div className="mf">
            <Bt
              small
              tone="ghost"
              onClick={() => {
                dispatch({ type: "openThread", name: c.person, role: "Freelancer" });
                router.push(viewHref("employer", "messages"));
              }}
            >
              Message
            </Bt>
            <Bt small tone="outline" onClick={() => toast(`Changes requested from ${c.person}`)}>
              Request changes
            </Bt>
            <Bt small onClick={approve}>
              {c.approve}
            </Bt>
          </div>
        </div>
      ))}
    </div>
  );
};
