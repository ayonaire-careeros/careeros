"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type KeyboardEvent } from "react";
import { JOB_FORM } from "@/constants/dashboard-copy";
import { viewHref } from "@/constants/dashboard";
import { Bt, CheckRow } from "@/components/dashboard/parts";
import { DashIcon } from "@/components/dashboard/icons";
import { useWorkspace } from "@/components/dashboard/workspace-provider";
import { Chips } from "@/components/dashboard/parts";

const MAX_SKILLS = 8;

export function budgetText(min: string, max: string, type: string): string {
  const suffix = type === "Hourly" ? " / hr" : type === "Monthly" ? " / month" : "";
  return `$${min || "0"} – $${max || "0"}${suffix}`;
}

export const PostJob = () => {
  const { dispatch, toast } = useWorkspace();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(JOB_FORM.categories[0]);
  const [level, setLevel] = useState("Intermediate");
  const [skills, setSkills] = useState<string[]>(["Figma"]);
  const [skill, setSkill] = useState("");
  const [type, setType] = useState("Fixed price");
  const [min, setMin] = useState("1500");
  const [max, setMax] = useState("3000");
  const [description, setDescription] = useState("");
  const [titleError, setTitleError] = useState(false);

  function addSkill(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const value = skill.trim();
    if (value && skills.length < MAX_SKILLS && !skills.includes(value)) {
      setSkills([...skills, value]);
      setSkill("");
    }
  }

  function draft() {
    const subject =
      category === "Product & Design"
        ? "redesign key flows in our mobile app"
        : "deliver a clearly scoped project";
    setDescription(
      `We’re looking for a ${level.toLowerCase()} ${title || "freelancer"} to help us ${subject}.\n\nDeliverables:\n• Audit of the current experience\n• Redesigned screens and a clickable prototype\n• Handover notes for engineering\n\nTimeline: 4–6 weeks. You’ll work with our PM and two engineers.`,
    );
    toast("Overview drafted. Edit it to fit your project.");
  }

  function publish(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError(true);
      toast("Add a job title to publish");
      return;
    }
    dispatch({
      type: "publishJob",
      job: {
        id: `n${Date.now()}`,
        title: title.trim(),
        status: "Open",
        proposals: 0,
        shortlisted: 0,
        hired: 0,
        posted: "just now",
        pay: `$${min} – $${max} · ${type}`,
      },
    });
    toast("Job published. Matching freelancers have been notified.");
    router.push(viewHref("employer", "jobs"));
  }

  return (
    <div className="g g21">
      <form className="cd" onSubmit={publish} noValidate>
        <h3 style={{ marginBottom: 16 }}>Tell freelancers what you need</h3>
        <div className="fld">
          <label htmlFor="pt">Job title</label>
          <input
            id="pt"
            className="in"
            required
            value={title}
            aria-invalid={titleError}
            style={titleError ? { borderColor: "#C0462E" } : undefined}
            placeholder="e.g. Product Designer for Fintech Mobile App"
            onChange={(e) => {
              setTitle(e.target.value);
              setTitleError(false);
            }}
          />
        </div>
        <div className="g g2" style={{ gap: 14 }}>
          <div className="fld">
            <label htmlFor="pc">Category</label>
            <select
              id="pc"
              className="in"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {JOB_FORM.categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="fld">
            <label htmlFor="pl">Experience level</label>
            <select id="pl" className="in" value={level} onChange={(e) => setLevel(e.target.value)}>
              {JOB_FORM.levels.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="fld">
          <label htmlFor="sk">Skills required</label>
          <div className="skin">
            {skills.map((s) => (
              <i key={s}>
                {s}
                <button
                  type="button"
                  aria-label={`Remove ${s}`}
                  onClick={() => setSkills(skills.filter((x) => x !== s))}
                >
                  ×
                </button>
              </i>
            ))}
            <input
              id="sk"
              value={skill}
              placeholder="Type a skill and press Enter"
              onChange={(e) => setSkill(e.target.value)}
              onKeyDown={addSkill}
            />
          </div>
          <small className="h">
            Add up to 8 skills. We use these to rank matching freelancers.
          </small>
        </div>
        <div className="fld">
          <span
            style={{
              display: "block",
              fontSize: 13.5,
              fontWeight: 600,
              color: "#2A332C",
              marginBottom: 6,
            }}
            id="bt-l"
          >
            Budget type
          </span>
          <div className="seg" role="radiogroup" aria-labelledby="bt-l">
            {JOB_FORM.budgetTypes.map((t) => (
              <label key={t}>
                <input
                  type="radio"
                  name="bt"
                  value={t}
                  checked={type === t}
                  onChange={() => setType(t)}
                />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="g g2" style={{ gap: 14 }}>
          <div className="fld">
            <label htmlFor="bmin">Budget from ($)</label>
            <input
              id="bmin"
              className="in"
              inputMode="numeric"
              value={min}
              onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))}
            />
          </div>
          <div className="fld">
            <label htmlFor="bmax">Budget to ($)</label>
            <input
              id="bmax"
              className="in"
              inputMode="numeric"
              value={max}
              onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))}
            />
          </div>
        </div>
        <div className="fld">
          <label htmlFor="pd">Project overview</label>
          <textarea
            id="pd"
            className="in"
            value={description}
            placeholder="What is the project, what should be delivered, and by when?"
            onChange={(e) => setDescription(e.target.value)}
          />
          <Bt small tone="ghost" style={{ marginTop: 6 }} onClick={draft}>
            <DashIcon name="spark" size={16} /> Write it with AI
          </Bt>
        </div>
        <div className="mf">
          <Bt tone="outline" onClick={() => toast("Draft saved")}>
            Save draft
          </Bt>
          <Bt type="submit">Publish job</Bt>
        </div>
      </form>

      <div className="prev">
        <div className="cd">
          <h3>Live preview</h3>
          <p className="mut" style={{ margin: "4px 0 14px" }}>
            This is how freelancers will see your job.
          </p>
          <article className="job" style={{ pointerEvents: "none" }}>
            <div>
              <h4>{title || "Your job title"}</h4>
              <div className="co">Payline Africa · {category}</div>
            </div>
            <div />
            <div className="meta">
              <span>
                <b>{budgetText(min, max, type)}</b>
              </span>
              <span>{type}</span>
              <span>{level}</span>
            </div>
            <p>{description || "Your project overview will appear here."}</p>
            <Chips
              items={skills.length ? skills : ["Add skills"]}
              style={{ gridColumn: "1 / -1" }}
            />
          </article>
        </div>
        <div className="cd" style={{ marginTop: 18 }}>
          <h3>After you publish</h3>
          {[
            "Matching freelancers are notified",
            "Proposals arrive ranked by fit score",
            "Shortlist, message and hire in one place",
          ].map((x) => (
            <CheckRow key={x} done>
              {x}
            </CheckRow>
          ))}
        </div>
      </div>
    </div>
  );
};
