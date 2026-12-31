"use client";

import { Bt, Pill, StatCard } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

function WithdrawForm() {
  const { wallet: WALLET } = useWorkspace().data.account;
  const { closeModal, toast } = useWorkspace();
  return (
    <>
      <ModalTitle sub={`Available: ${WALLET.balance}`}>Withdraw funds</ModalTitle>
      <div className="fld">
        <label htmlFor="wa">Amount ($)</label>
        <input id="wa" className="in" inputMode="numeric" defaultValue="1240" />
      </div>
      <div className="fld">
        <span
          className="fld-l"
          style={{ display: "block", fontWeight: 600, fontSize: 13.5, marginBottom: 6 }}
        >
          To
        </span>
        <div className="li" style={{ border: "1px solid #E7E2D0", borderRadius: 12, padding: 12 }}>
          <div>
            <b>GTBank</b>
            <small>{WALLET.payout.note}</small>
          </div>
          <Pill tone="g" label="Default" />
        </div>
      </div>
      <p className="mut">Arrives in 1–2 business days. No withdrawal fee.</p>
      <div className="mf">
        <Bt tone="outline" onClick={closeModal}>
          Cancel
        </Bt>
        <Bt
          onClick={() => {
            closeModal();
            toast("Withdrawal requested. You’ll get an email when it arrives.");
          }}
        >
          Withdraw
        </Bt>
      </div>
    </>
  );
}

export const Wallet = () => {
  const { wallet: WALLET } = useWorkspace().data.account;
  const { openModal, toast } = useWorkspace();
  return (
    <div className="g g21">
      <div className="g" style={{ alignContent: "start" }}>
        <div className="bal">
          <small>Available balance</small>
          <b>{WALLET.balance}</b>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Bt tone="yellow" onClick={() => openModal(<WithdrawForm />)}>
              Withdraw
            </Bt>
            <Bt
              tone="outline"
              style={{
                background: "transparent",
                color: "#fff",
                borderColor: "rgba(255,255,255,.5)",
              }}
              onClick={() => toast("Statement downloaded (sample)")}
            >
              Download statement
            </Bt>
          </div>
        </div>
        <div className="cd">
          <h3>Transactions</h3>
          <div className="tw">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th style={{ textAlign: "right" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {WALLET.transactions.map((t, i) => (
                  <tr key={i}>
                    <td>{t.date}</td>
                    <td>
                      <b>{t.label}</b>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 600,
                        color: t.amount.startsWith("+") ? "#1E7B3C" : "#A33A24",
                      }}
                    >
                      {t.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="g" style={{ alignContent: "start" }}>
        <StatCard label="In escrow" value={WALLET.inEscrow.value} note={WALLET.inEscrow.note} />
        <StatCard label="Earned in 2026" value={WALLET.earned} />
        <div className="cd">
          <h3>Payout method</h3>
          <div className="li">
            <div>
              <b>{WALLET.payout.title}</b>
              <small>{WALLET.payout.note}</small>
            </div>
            <Pill tone="g" label="Default" />
          </div>
        </div>
      </div>
    </div>
  );
};
