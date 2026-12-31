"use client";

import { Bt, Pill, StatCard } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

export const Payments = () => {
  const { invoices: INVOICES, payments: PAYMENTS } = useWorkspace().data.account;
  const { openModal, closeModal, toast } = useWorkspace();
  function pay(invoice: (typeof INVOICES)[number]) {
    openModal(
      <>
        <ModalTitle sub={`${invoice.amount} to ${invoice.person} · Visa ending 4417`}>
          {`Pay ${invoice.id}`}
        </ModalTitle>
        <div className="mf">
          <Bt tone="outline" onClick={closeModal}>
            Cancel
          </Bt>
          <Bt
            tone="yellow"
            onClick={() => {
              closeModal();
              toast("Invoice paid");
            }}
          >
            Pay {invoice.amount}
          </Bt>
        </div>
      </>,
    );
  }

  return (
    <div className="g g21">
      <div className="cd">
        <h3>
          Invoices{" "}
          <Bt small tone="outline" onClick={() => toast("All invoices downloaded (sample)")}>
            Download all
          </Bt>
        </h3>
        <div className="tw">
          <table className="tbl">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Freelancer</th>
                <th>Date</th>
                <th style={{ textAlign: "right" }}>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((r) => (
                <tr key={r.id}>
                  <td>
                    <b>{r.id}</b>
                  </td>
                  <td>{r.person}</td>
                  <td>{r.date}</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>{r.amount}</td>
                  <td>
                    {r.paid ? (
                      <Pill tone="g" label="Paid" />
                    ) : (
                      <Bt small tone="yellow" onClick={() => pay(r)}>
                        Pay now
                      </Bt>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="g" style={{ alignContent: "start" }}>
        <div className="bal">
          <small>Spend this month</small>
          <b>{PAYMENTS.spend.value}</b>
          <small>{PAYMENTS.spend.note}</small>
        </div>
        <div className="cd">
          <h3>Payment method</h3>
          <div className="li">
            <div>
              <b>{PAYMENTS.method.title}</b>
              <small>{PAYMENTS.method.note}</small>
            </div>
            <Pill tone="g" label="Default" />
          </div>
          <Bt
            small
            tone="ghost"
            onClick={() => toast("Payment methods are managed by your organisation owner")}
          >
            Manage
          </Bt>
        </div>
        <StatCard
          label="Funds in escrow"
          value={PAYMENTS.escrow.value}
          note={PAYMENTS.escrow.note}
        />
      </div>
    </div>
  );
};
