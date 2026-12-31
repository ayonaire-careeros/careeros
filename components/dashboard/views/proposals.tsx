"use client";

import { useState } from "react";
import { viewHref } from "@/constants/dashboard";
import type { ProposalStatus } from "@/types/dashboard";
import { Bt, BtLink, Pill, StatCard } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

const TABS: ("all" | ProposalStatus)[] = [
  "all",
  "Interview",
  "Shortlisted",
  "Viewed",
  "Submitted",
  "Declined",
];

export const Proposals = () => {
  const { state, openModal, closeModal } = useWorkspace();
  const [tab, setTab] = useState<(typeof TABS)[number]>("all");
  const list = state.proposals.filter((p) => tab === "all" || p.status === tab);
  const p = state.proposals;
  const stats = [
    { label: "Submitted", value: p.length },
    { label: "Viewed by client", value: p.filter((x) => x.status !== "Submitted").length },
    {
      label: "Shortlisted / Interview",
      value: p.filter((x) => x.status === "Shortlisted" || x.status === "Interview").length,
    },
    { label: "Response rate", value: "80%" },
  ];

  return (
    <>
      <div className="g g4" style={{ marginBottom: 18 }}>
        {stats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
      </div>
      <div className="cd">
        <div className="sp">
          <div className="tabs">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                className={tab === t ? "on" : undefined}
                onClick={() => setTab(t)}
              >
                {t === "all" ? "All" : t}
              </button>
            ))}
          </div>
          <BtLink small href={viewHref("freelancer", "jobs")}>
            Find more work
          </BtLink>
        </div>
        <div className="tw">
          <table className="tbl">
            <thead>
              <tr>
                <th>Job</th>
                <th>Your bid</th>
                <th>Sent</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {list.map((row, i) => (
                <tr key={`${row.job}-${i}`}>
                  <td>
                    <b>{row.job}</b>
                    <small>{row.company}</small>
                  </td>
                  <td>{row.bid}</td>
                  <td>{row.sent}</td>
                  <td>
                    <Pill status={row.status} />
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <Bt
                      small
                      tone="outline"
                      onClick={() =>
                        openModal(
                          <>
                            <ModalTitle sub="Your proposal">{row.job}</ModalTitle>
                            <p>
                              I’m a product designer with 6 years in fintech and health products.
                              I’d start with a short audit and a usability test with five users…
                            </p>
                            <div className="mf" style={{ marginTop: 16 }}>
                              <Bt tone="outline" onClick={closeModal}>
                                Close
                              </Bt>
                              <BtLink
                                href={viewHref("freelancer", "messages")}
                                onClick={closeModal}
                              >
                                Message client
                              </BtLink>
                            </div>
                          </>,
                        )
                      }
                    >
                      View
                    </Bt>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
