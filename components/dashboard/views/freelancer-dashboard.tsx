"use client";

import Link from "@/components/ui/link";
import { viewHref } from "@/constants/dashboard";
import { DashIcon, type DashIconName } from "@/components/dashboard/icons";
import { Avatar, BtLink, CardHead, CheckRow, StatCard } from "@/components/dashboard/parts";
import { useWorkspace } from "@/components/dashboard/workspace-provider";
import { JobCard } from "./job-card";

const F = (slug: string) => viewHref("freelancer", slug);

export const FreelancerDashboard = () => {
  const { profile: PROFILE } = useWorkspace().data.account;
  const { data, state } = useWorkspace();
  const top = [...data.records.jobs].sort((a, b) => b.fit - a.fit).slice(0, 3);
  const active = state.proposals.filter((p) => p.status !== "Declined").length;
  const stats: {
    label: string;
    value: string | number;
    icon: DashIconName;
    note: string;
    key?: boolean;
  }[] = [
    {
      label: "Earned this month",
      value: "$1,240",
      icon: "money",
      note: "+$480 vs November",
      key: true,
    },
    { label: "Active proposals", value: active, icon: "doc", note: "2 moved forward this week" },
    { label: "Interviews", value: "1", icon: "cal", note: "Friday · 2:00pm WAT" },
    { label: "Active contracts", value: "1", icon: "shield", note: "Milestone 2 due 12 Dec" },
  ];

  return (
    <>
      <div className="hello">
        <div>
          <h2>Good afternoon, Amina 👋</h2>
          <p>
            You have an interview with Payline Africa on Friday and 2 new jobs that match your
            skills.
          </p>
        </div>
        <div className="hello-r">
          <small>UP NEXT</small>
          <div className="hr-i">
            <span className="hr-ic">
              <DashIcon name="cal" />
            </span>
            <div>
              <b>Interview with Payline Africa</b>
              <span>Fri · 2:00pm WAT · Product Designer</span>
            </div>
          </div>
          <div className="hr-b">
            <BtLink small href={F("ai")}>
              Prepare with AI
            </BtLink>
            <BtLink small tone="outline" href={F("jobs")}>
              Find Work
            </BtLink>
          </div>
        </div>
      </div>

      <div className="g g4" style={{ marginBottom: 18 }}>
        {stats.map((s) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            icon={s.icon}
            note={s.note}
            highlight={s.key}
          />
        ))}
      </div>

      <div className="g g21">
        <div className="cd">
          <CardHead title="Recommended for you" link={<Link href={F("jobs")}>See all →</Link>} />
          <div className="g" style={{ marginTop: 14 }}>
            {top.map((j) => (
              <JobCard key={j.id} job={j} />
            ))}
          </div>
        </div>
        <div className="g" style={{ alignContent: "start" }}>
          <div className="cd ps">
            <h3>Profile strength</h3>
            <div className="ps-top">
              <div
                className="ps-ring"
                style={{ "--p": PROFILE.strengthPercent } as React.CSSProperties}
              >
                <b>{PROFILE.strengthPercent}%</b>
              </div>
              <div>
                <b className="ps-t">2 sections to go</b>
                <p>Profiles at 100% get 3× more client views.</p>
                <BtLink small href={F("profile")}>
                  Complete profile
                </BtLink>
              </div>
            </div>
            {PROFILE.strength.map((c) => (
              <CheckRow
                key={c.label}
                done={c.done}
                action={c.done ? null : <Link href={F("profile")}>Add</Link>}
              >
                {c.label}
              </CheckRow>
            ))}
          </div>
          <div className="cd">
            <CardHead title="Messages" link={<Link href={F("messages")}>Open →</Link>} />
            {state.threads.slice(0, 3).map((t) => (
              <div className="li" key={t.name}>
                <Avatar name={t.name} image={t.image} />
                <div>
                  <b>{t.name}</b>
                  <small>{t.messages[t.messages.length - 1]?.text}</small>
                </div>
                {t.unread ? <span className="dot" /> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
