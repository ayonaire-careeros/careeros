"use client";

import Link from "@/components/ui/link";
import { useState, type FormEvent } from "react";
import { TEAM_ROLES, type TeamMember } from "@/constants/dashboard-copy";
import { Bt, CheckRow, Pill } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

function InviteForm({ onInvite }: { onInvite: (member: TeamMember) => void }) {
  const { closeModal, toast } = useWorkspace();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(TEAM_ROLES[0]);
  const [error, setError] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(true);
      return;
    }
    onInvite({ name: email.split("@")[0], email, role, status: "Invited" });
    closeModal();
    toast(`Invitation sent to ${email}`);
  }

  return (
    <>
      <ModalTitle sub="They’ll get an email invitation to join Payline Africa’s workspace.">
        Invite a team member
      </ModalTitle>
      <form onSubmit={submit} noValidate>
        <div className="fld">
          <label htmlFor="te">Work email</label>
          <input
            id="te"
            className="in"
            type="email"
            required
            value={email}
            aria-invalid={error}
            style={error ? { borderColor: "#C0462E" } : undefined}
            placeholder="name@payline.africa"
            onChange={(e) => {
              setEmail(e.target.value);
              setError(false);
            }}
          />
        </div>
        <div className="fld">
          <label htmlFor="tr">Role</label>
          <select id="tr" className="in" value={role} onChange={(e) => setRole(e.target.value)}>
            {TEAM_ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="mf">
          <Bt tone="outline" onClick={closeModal}>
            Cancel
          </Bt>
          <Bt type="submit">Send invitation</Bt>
        </div>
      </form>
    </>
  );
}

export const Team = () => {
  const { team: TEAM, company: COMPANY } = useWorkspace().data.account;
  const { openModal, toast } = useWorkspace();
  const [members, setMembers] = useState<TeamMember[]>(TEAM);

  return (
    <div className="g g21">
      <div className="cd">
        <h3>
          Team members{" "}
          <Bt
            small
            onClick={() =>
              openModal(<InviteForm onInvite={(m) => setMembers((list) => [...list, m])} />)
            }
          >
            + Invite member
          </Bt>
        </h3>
        <div className="tw">
          <table className="tbl">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.email}>
                  <td>
                    <b>{m.name}</b>
                    <small>{m.email}</small>
                  </td>
                  <td>{m.role}</td>
                  <td>
                    <Pill tone={m.status === "Active" ? "g" : "y"} label={m.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="cd">
        <h3>Company profile</h3>
        <div className="li">
          <span className="av" style={{ borderRadius: 12 }}>
            {COMPANY.initials}
          </span>
          <div>
            <b>{COMPANY.name}</b>
            <small>{COMPANY.meta}</small>
          </div>
        </div>
        {COMPANY.checks.map((c) => (
          <CheckRow
            key={c.label}
            done={c.done}
            action={
              c.done ? null : (
                <Link
                  href="/app/employer/team"
                  onClick={(e) => {
                    e.preventDefault();
                    toast("Company profile editor (sample)");
                  }}
                >
                  Add
                </Link>
              )
            }
          >
            {c.label}
          </CheckRow>
        ))}
      </div>
    </div>
  );
};
