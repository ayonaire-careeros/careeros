"use client";

import Link from "@/components/ui/link";
import { useRouter } from "next/navigation";
import { viewHref } from "@/constants/dashboard";
import { Avatar, BtLink, CardHead, Pill, StatCard } from "@/components/dashboard/parts";
import type { DashIconName } from "@/components/dashboard/icons";
import { useWorkspace } from "@/components/dashboard/workspace-provider";

const E = (slug: string) => viewHref("employer", slug);

export const EmployerDashboard = () => {
  const { activity: EMPLOYER_ACTIVITY } = useWorkspace().data.account;
  const { data, state, dispatch } = useWorkspace();
  const router = useRouter();
  const open = state.postedJobs.filter((j) => j.status !== "Hired").length;
  const stats: {
    label: string;
    value: string | number;
    icon: DashIconName;
    note: string;
    key?: boolean;
  }[] = [
    { label: "New proposals", value: "18", icon: "doc", note: "+7 since yesterday", key: true },
    { label: "Open jobs", value: open, icon: "brief", note: "1 closing this week" },
    { label: "Interviews this week", value: "4", icon: "cal", note: "Next: Fri · 2:00pm" },
    { label: "Spend this month", value: "$3,460", icon: "money", note: "2 active contracts" },
  ];

  return (
    <>
      <div className="hello">
        <div>
          <h2>Welcome back, Tunde 👋</h2>
          <p>
            12 new proposals came in for your Product Designer role, and 2 interviews are booked
            this week.
          </p>
        </div>
        <div className="hello-r">
          <small>BEST MATCH</small>
          <div className="hr-i">
            <Avatar name="Amina Bello" image="/assets/images/people/p1.jpg" />
            <div>
              <b>Amina Bello · 94% fit</b>
              <span>Product Designer · $30/hr · Lagos</span>
            </div>
          </div>
          <div className="hr-b">
            <BtLink small href={E("talent")}>
              View Profile
            </BtLink>
            <BtLink small tone="outline" href={E("post")}>
              Post a Job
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
          <CardHead title="Your jobs" link={<Link href={E("jobs")}>Manage →</Link>} />
          <div className="tw">
            <table className="tbl" style={{ marginTop: 8 }}>
              <thead>
                <tr>
                  <th>Job</th>
                  <th>Proposals</th>
                  <th>Shortlisted</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {state.postedJobs.map((j) => (
                  <tr
                    key={j.id}
                    style={{ cursor: "pointer" }}
                    tabIndex={0}
                    onClick={() => {
                      dispatch({ type: "selectJob", id: j.id });
                      router.push(E("jobs"));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        dispatch({ type: "selectJob", id: j.id });
                        router.push(E("jobs"));
                      }
                    }}
                  >
                    <td>
                      <b>{j.title}</b>
                      <small>
                        {j.pay} · {j.posted}
                      </small>
                    </td>
                    <td>{j.proposals}</td>
                    <td>{j.shortlisted}</td>
                    <td>
                      <Pill status={j.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="g" style={{ alignContent: "start" }}>
          <div className="cd">
            <CardHead title="Top matches" link={<Link href={E("talent")}>Find talent →</Link>} />
            {data.records.talent.slice(0, 3).map((t) => (
              <div className="li" key={t.id}>
                <Avatar name={t.name} image={t.image} />
                <div>
                  <b>{t.name}</b>
                  <small>
                    {t.role} · ${t.rate}/hr
                  </small>
                </div>
                <Pill tone="g" label={`${t.fit}%`} />
              </div>
            ))}
          </div>
          <div className="cd">
            <h3>Activity</h3>
            {EMPLOYER_ACTIVITY.map((a) => (
              <div className="li" key={a.text}>
                <span className="dot" />
                <div>
                  <b style={{ fontWeight: 500 }}>{a.text}</b>
                  <small>{a.when}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
