"use client";

import Image from "next/image";
import Link from "@/components/ui/link";
import { useMemo, useState, type FormEvent } from "react";
import { MatchDialog } from "@/components/boards/talent-finder";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import type { FinderJob, FinderTalent } from "@/types/board";
import type { FreelancerProfile } from "@/types/profile";

type Tab = "packages" | "portfolio" | "reviews" | "history";
type Dialog =
  | { kind: "message" }
  | { kind: "hire"; pack: number | null }
  | { kind: "book" }
  | { kind: "video" }
  | { kind: "invite" };

const TIERS = ["Basic", "Standard", "Premium"];
const SLOTS = ["9:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Check({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      strokeWidth={3}
      {...stroke}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function Photo({ p, className }: { p: FreelancerProfile; className?: string }) {
  if (p.image) {
    return <Image src={p.image} alt={p.name} width={128} height={128} className={className} />;
  }
  return <span className="pf-in">{initials(p.name)}</span>;
}

// Next five working days, starting tomorrow
export function nextWorkingDays(from: Date, count = 5): Date[] {
  const days: Date[] = [];
  for (let i = 1; days.length < count; i++) {
    const day = new Date(from.getTime() + i * 864e5);
    if (day.getDay() % 6) days.push(day);
  }
  return days;
}

function toFinderTalent(p: FreelancerProfile): FinderTalent {
  return {
    id: p.id,
    name: p.name,
    image: p.image || null,
    role: p.role,
    location: `${p.city}, ${p.country}`,
    skills: p.skills,
    rate: p.rate,
    rating: p.rating,
    jobsDone: p.jobsDone,
    available: /now/i.test(p.availability),
    vetted: p.verified,
    level: p.level,
    bio: p.bio,
  };
}

export const FreelancerProfileView = ({
  profile: p,
  similar,
  jobs,
}: {
  profile: FreelancerProfile;
  similar: FreelancerProfile[];
  jobs: FinderJob[];
}) => {
  const { toast } = useToast();
  const [tab, setTab] = useState<Tab>("packages");
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const first = p.name.split(" ")[0];
  const now = /now/i.test(p.availability);
  const close = () => setDialog(null);

  const tabs: { id: Tab; label: string }[] = [
    { id: "packages", label: "Service packages" },
    { id: "portfolio", label: "Portfolio" },
    { id: "reviews", label: `Reviews (${p.reviews.length})` },
    { id: "history", label: "Work history" },
  ];
  const stats = [
    ["Rating", `${p.rating.toFixed(1)} ★`],
    ["Completed jobs", String(p.jobsDone)],
    ["Location", p.city],
    ["Availability", p.workType],
    ["Languages", p.languages.join(", ")],
    ["Response", p.responseTime],
  ];

  return (
    <>
      <div className="pf-c pf-hd">
        <div className="pf-who">
          <div className="pf-av">
            <Photo p={p} />
            <i className={now ? "" : "off"} title={now ? "Online" : "Offline"} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="pf-nm">
              <h1>{p.name}</h1>
              {p.verified && (
                <span className="pf-bd">
                  <Check /> Verified
                </span>
              )}
              <span className={cn("pf-st", !now && "wait")}>{p.availability}</span>
            </div>
            <div className="pf-role">{p.role}</div>
            <div className="pf-sub">
              <span className="pf-lv">{p.level}</span>
              <span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  {...stroke}
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {p.city}
                {p.country ? `, ${p.country}` : ""}
              </span>
              {p.verified && (
                <span className="pf-id">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    strokeWidth={2.2}
                    {...stroke}
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>{" "}
                  ID verified
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="pf-act">
          <div className="pf-rate">
            <small>Hourly rate</small>
            <b>${p.rate}/hr</b>
          </div>
          <div className="pf-btns">
            <button type="button" className="pf-b g" onClick={() => setDialog({ kind: "message" })}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                strokeWidth={2}
                {...stroke}
                aria-hidden="true"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>{" "}
              Message
            </button>
            <button
              type="button"
              className="pf-b"
              onClick={() => setDialog({ kind: "hire", pack: null })}
            >
              Hire
            </button>
          </div>
          <button type="button" className="pf-b y" onClick={() => setDialog({ kind: "book" })}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              strokeWidth={2}
              {...stroke}
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>{" "}
            Book a call
          </button>
        </div>
      </div>

      <div className="pf-stats">
        {stats.map(([label, value]) => (
          <div className="pf-s" key={label}>
            <small>{label}</small>
            <b title={value}>{value}</b>
          </div>
        ))}
      </div>

      <div className="pf-g">
        <div className="pf-col">
          <div className="pf-c">
            <h2>About</h2>
            <p>{p.about}</p>
          </div>
          <div className="pf-c">
            <div className="pf-tabs" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  className={tab === t.id ? "on" : undefined}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div>
              {tab === "packages" && (
                <div className="pf-pk">
                  {p.packages.map((k, i) => (
                    <div className="pf-p" key={k.title}>
                      <small>{TIERS[i]}</small>
                      <b>{k.title}</b>
                      <p>{k.description}</p>
                      <div className="pf-pr">
                        <strong>${k.price.toLocaleString("en-US")}</strong>
                        <span>
                          {k.days} day{k.days > 1 ? "s" : ""}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="pf-b"
                        onClick={() => setDialog({ kind: "hire", pack: i })}
                      >
                        Select
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {tab === "portfolio" && (
                <div className="pf-pt">
                  {p.portfolio.map((w) => (
                    <div className="pf-w" key={w.title}>
                      <div className="th" />
                      <div className="b">
                        <b>{w.title}</b>
                        <small>{w.client}</small>
                        <div className="pf-tg">
                          {w.tags.map((t) => (
                            <i key={t}>{t}</i>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {tab === "reviews" && (
                <div className="pf-rv">
                  {p.reviews.map((r) => (
                    <div className="pf-r" key={r.quote}>
                      <div className="st">
                        ★★★★★{" "}
                        <span style={{ color: "#0B5224", letterSpacing: 0, fontWeight: 600 }}>
                          {r.score.toFixed(1)}
                        </span>
                      </div>
                      <p>“{r.quote}”</p>
                      <footer>
                        <b>{r.author}</b>, {r.company}
                      </footer>
                    </div>
                  ))}
                </div>
              )}
              {tab === "history" && (
                <div className="pf-hi">
                  {p.history.map((h) => (
                    <div key={`${h.title}-${h.years}`}>
                      <span>
                        <b>{h.title}</b>
                        <small>{h.company}</small>
                      </span>
                      <small>{h.years}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pf-col">
          <div className="pf-c">
            <h2>Intro video</h2>
            <button
              type="button"
              className="pf-vid"
              aria-label="Play intro video, 1:02"
              onClick={() => setDialog({ kind: "video" })}
            >
              <Photo p={p} />
              <span aria-hidden="true">▶</span>
              <em>1:02</em>
            </button>
          </div>
          <div className="pf-c">
            <h2>Skills</h2>
            <div className="pf-sk">
              {p.skills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
          <div className="pf-c">
            <h2>Verification</h2>
            <div className="pf-ver">
              {[
                ["Identity", p.verified],
                ["Portfolio review", true],
                ["Live work trial", p.verified],
                ["Reference check", p.verified],
              ].map(([label, ok]) => (
                <div key={String(label)}>
                  <i className={ok ? "" : "no"}>{ok ? <Check /> : "–"}</i>
                  {label}
                  {ok ? null : <small style={{ color: "#6B6B5A" }}> · pending</small>}
                </div>
              ))}
            </div>
          </div>
          <div className="pf-c">
            <h2>Actions</h2>
            <div className="pf-acts">
              <button
                type="button"
                className="pf-b g"
                onClick={() => setDialog({ kind: "message" })}
              >
                Send message
              </button>
              <button type="button" className="pf-b" onClick={() => setDialog({ kind: "invite" })}>
                Invite to job
              </button>
            </div>
          </div>
          <div className="pf-c">
            <h2>Similar freelancers</h2>
            <div className="pf-sim">
              {similar.map((s) => (
                <Link key={s.id} href={`/freelancers/${s.id}`}>
                  <Photo p={s} />
                  <span>
                    <b>{s.name}</b>
                    <small>{s.role}</small>
                  </span>
                  <em>${s.rate}</em>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="pf-note">Sample profile shown for illustration.</p>

      <Modal
        open={dialog !== null}
        onOpenChange={(open) => !open && close()}
        title={`${p.name} · ${p.role}`}
        hideTitle
      >
        {dialog?.kind === "message" && (
          <MessageForm
            key="message"
            first={first}
            response={p.responseTime}
            onCancel={close}
            onDone={(t) => {
              close();
              toast(t);
            }}
          />
        )}
        {dialog?.kind === "hire" && (
          <HireForm
            key={`hire-${dialog.pack ?? "none"}`}
            profile={p}
            pack={dialog.pack}
            onCancel={close}
            onDone={(t) => {
              close();
              toast(t);
            }}
          />
        )}
        {dialog?.kind === "book" && (
          <BookForm
            key="book"
            first={first}
            onCancel={close}
            onDone={(t) => {
              close();
              toast(t);
            }}
          />
        )}
        {dialog?.kind === "video" && (
          <div className="pf-md">
            <div className="pf-vid" style={{ cursor: "default" }}>
              <Photo p={p} />
              <span>▶</span>
            </div>
            <h3 style={{ marginTop: 16 }}>{p.name} · intro</h3>
            <p className="l">
              Every vetted profile has a short intro video where the freelancer explains how they
              work. Sample video shown.
            </p>
          </div>
        )}
        {dialog?.kind === "invite" && (
          <MatchDialog
            key="invite"
            talent={toFinderTalent(p)}
            jobs={jobs}
            preset={null}
            onClose={close}
          />
        )}
      </Modal>
    </>
  );
};

function MessageForm({
  first,
  response,
  onCancel,
  onDone,
}: {
  first: string;
  response: string;
  onCancel: () => void;
  onDone: (toast: string) => void;
}) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (text.trim().length < 10) {
      setError(`Write a little more so ${first} knows what you need.`);
      return;
    }
    onDone(`Message sent to ${first}`);
  }
  return (
    <div className="pf-md">
      <h3>Message {first}</h3>
      <p className="l">Usually replies in {response.replace("≈ ", "about ")}.</p>
      <form onSubmit={submit} noValidate>
        <label htmlFor="pfm">Your message</label>
        <textarea
          id="pfm"
          value={text}
          placeholder={`Hi ${first}, I have a project that needs…`}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="err" role="alert">
          {error}
        </div>
        <div className="ft">
          <button type="button" className="pf-b" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="pf-b g">
            Send message
          </button>
        </div>
      </form>
    </div>
  );
}

function HireForm({
  profile: p,
  pack,
  onCancel,
  onDone,
}: {
  profile: FreelancerProfile;
  pack: number | null;
  onCancel: () => void;
  onDone: (toast: string) => void;
}) {
  const chosen = pack === null ? null : p.packages[pack];
  const [title, setTitle] = useState(chosen?.title ?? "");
  const [type, setType] = useState(chosen ? "Fixed price" : `Hourly ($${p.rate}/hr)`);
  const [amount, setAmount] = useState(String(chosen ? chosen.price : 20));
  const [details, setDetails] = useState(chosen?.description ?? "");
  const [error, setError] = useState("");
  const first = p.name.split(" ")[0];

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return setError("Add a contract title.");
    if (!(Number(amount) > 0)) return setError("Enter a number above 0.");
    onDone(`Offer sent to ${first}. You’ll hear back within ${p.responseTime.replace("≈ ", "")}`);
  }

  return (
    <div className="pf-md">
      <h3>Hire {first}</h3>
      <p className="l">
        Send an offer. Payment is held safely and only released when you approve each milestone.
      </p>
      <form onSubmit={submit} noValidate>
        <label htmlFor="pft">Contract title</label>
        <input
          id="pft"
          value={title}
          placeholder={`e.g. ${p.portfolio[0]?.title ?? "Project"}`}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="row">
          <div>
            <label htmlFor="pfy">Contract type</label>
            <select id="pfy" value={type} onChange={(e) => setType(e.target.value)}>
              <option>Fixed price</option>
              <option>{`Hourly ($${p.rate}/hr)`}</option>
            </select>
          </div>
          <div>
            <label htmlFor="pfa">{chosen ? "Budget (USD)" : "Weekly hours"}</label>
            <input
              id="pfa"
              inputMode="numeric"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>
        <label htmlFor="pfd">Describe the work</label>
        <textarea id="pfd" value={details} onChange={(e) => setDetails(e.target.value)} />
        <div className="err" role="alert">
          {error}
        </div>
        <div className="ft">
          <button type="button" className="pf-b" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="pf-b g">
            Send offer
          </button>
        </div>
      </form>
    </div>
  );
}

function BookForm({
  first,
  onCancel,
  onDone,
}: {
  first: string;
  onCancel: () => void;
  onDone: (toast: string) => void;
}) {
  const days = useMemo(() => nextWorkingDays(new Date()), []);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [error, setError] = useState("");

  function confirm() {
    if (!slot) return setError("Choose a time first.");
    const when = days[day].toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "short",
    });
    onDone(`Call booked with ${first}: ${when} at ${slot}`);
  }

  return (
    <div className="pf-md">
      <h3>Book a call with {first}</h3>
      <p className="l">A free 20-minute intro call. Times shown in your time zone.</p>
      <label>Day</label>
      <div className="pf-days">
        {days.map((d, i) => (
          <button
            key={i}
            type="button"
            className={i === day ? "on" : undefined}
            onClick={() => setDay(i)}
          >
            {d.toLocaleDateString("en-GB", { weekday: "short" })}
            <b>{d.getDate()}</b>
          </button>
        ))}
      </div>
      <label>Time</label>
      <div className="pf-sl">
        {SLOTS.map((s) => (
          <button
            key={s}
            type="button"
            className={s === slot ? "on" : undefined}
            onClick={() => {
              setSlot(s);
              setError("");
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="err" role="alert">
        {error}
      </div>
      <div className="ft">
        <button type="button" className="pf-b" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="pf-b g" onClick={confirm}>
          Confirm booking
        </button>
      </div>
    </div>
  );
}
