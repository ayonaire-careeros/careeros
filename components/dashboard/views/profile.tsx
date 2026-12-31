"use client";

import Link from "@/components/ui/link";
import { Avatar, Bt, Chips, CheckRow, Pill, Progress } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

export const Profile = () => {
  const { profile: PROFILE } = useWorkspace().data.account;
  const { data, openModal, closeModal, toast } = useWorkspace();
  const user = data.user;

  function edit(section: string) {
    openModal(
      <>
        <ModalTitle sub="Keep it clear and specific. Clients read this first.">
          {section}
        </ModalTitle>
        <label className="ap-vh" htmlFor="pe">
          {section}
        </label>
        <textarea id="pe" className="in" placeholder="Add details…" />
        <div className="mf" style={{ marginTop: 14 }}>
          <Bt tone="outline" onClick={closeModal}>
            Cancel
          </Bt>
          <Bt
            onClick={() => {
              closeModal();
              toast(`${section} saved`);
            }}
          >
            Save
          </Bt>
        </div>
      </>,
    );
  }

  return (
    <div className="g g21">
      <div className="g" style={{ alignContent: "start" }}>
        <div
          className="cd"
          style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}
        >
          <Avatar name={user.name} image={user.image} large />
          <div style={{ flex: 1, minWidth: 200 }}>
            <h3 style={{ display: "block", fontSize: 22 }}>
              {user.name} <Pill tone="d" label="✓ Vetted" />
            </h3>
            <div className="mut">{PROFILE.headline}</div>
          </div>
          <Link className="bt o sm" href="/find-talent">
            Preview public profile
          </Link>
        </div>

        <ProfileSection title="Professional Overview" onEdit={edit}>
          {PROFILE.sections[0].text}
        </ProfileSection>
        <ProfileSection title="Skills & Expertise" onEdit={edit}>
          <Chips items={PROFILE.skills} />
        </ProfileSection>
        <ProfileSection title="Work Experience" onEdit={edit}>
          {PROFILE.sections[1].text}
        </ProfileSection>
        <ProfileSection title="Portfolio & Previous Projects" onEdit={edit}>
          <div className="g g3" style={{ gap: 10, marginTop: 4 }}>
            {PROFILE.portfolio.map((p) => (
              <div
                key={p.title}
                style={{
                  aspectRatio: "4/3",
                  borderRadius: 12,
                  background: `linear-gradient(135deg,${p.colours})`,
                  color: "#fff",
                  fontWeight: 600,
                  padding: 12,
                  display: "flex",
                  alignItems: "flex-end",
                  fontSize: 13.5,
                }}
              >
                {p.title}
              </div>
            ))}
          </div>
        </ProfileSection>
        {PROFILE.missing.map((title) => (
          <div className="cd" style={{ borderStyle: "dashed" }} key={title}>
            <h3>
              {title}
              <Bt small tone="yellow" onClick={() => edit(title)}>
                + Add
              </Bt>
            </h3>
            <p className="mut" style={{ marginTop: 6 }}>
              Not added yet. Completing this section raises your profile strength.
            </p>
          </div>
        ))}
      </div>

      <div className="g" style={{ alignContent: "start" }}>
        <div className="cd">
          <h3>
            Profile strength <Pill tone="y" label={`${PROFILE.strengthPercent}%`} />
          </h3>
          <div style={{ margin: "12px 0" }}>
            <Progress value={PROFILE.strengthPercent} />
          </div>
          <p className="mut">Add your education and work preferences to reach 100%.</p>
        </div>
        <div className="cd">
          <h3>Verification</h3>
          {PROFILE.verification.map((v) => (
            <CheckRow
              key={v.label}
              done={v.done}
              action={
                v.done ? null : (
                  <a
                    href="#reference"
                    onClick={(e) => {
                      e.preventDefault();
                      toast("Reference request sent (sample)");
                    }}
                  >
                    Request
                  </a>
                )
              }
            >
              {v.label}
            </CheckRow>
          ))}
        </div>
      </div>
    </div>
  );
};

function ProfileSection({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: (title: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="cd">
      <h3>
        {title}
        <Bt small tone="ghost" onClick={() => onEdit(title)}>
          Edit
        </Bt>
      </h3>
      <div style={{ marginTop: 10, color: "#3B4A3D" }}>{children}</div>
    </div>
  );
}
