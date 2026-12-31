"use client";

import Link from "@/components/ui/link";
import { useState, type FormEvent } from "react";
import { viewHref } from "@/constants/dashboard";
import { DashIcon } from "@/components/dashboard/icons";
import { Avatar, Bt, Pill, Progress } from "@/components/dashboard/parts";
import { useWorkspace } from "@/components/dashboard/workspace-provider";

type Tab = "tasks" | "files" | "notes";
const TABS: { id: Tab; label: string }[] = [
  { id: "tasks", label: "Tasks" },
  { id: "files", label: "Files" },
  { id: "notes", label: "Notes" },
];

const percent = (done: number, total: number) => (total ? Math.round((100 * done) / total) : 0);

export const Workspaces = () => {
  const { state, dispatch, toast } = useWorkspace();
  const [selected, setSelected] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("tasks");
  const [task, setTask] = useState("");
  const project = state.projects.find((p) => p.id === selected);

  function addTask(e: FormEvent) {
    e.preventDefault();
    const label = task.trim();
    if (!label || !project) return;
    dispatch({ type: "addTask", project: project.id, label });
    setTask("");
  }

  if (!project) {
    return (
      <>
        <div className="sp">
          <p className="mut">
            One workspace per client project: tasks, files and notes in one place.
          </p>
          <div className="tabs">
            <button type="button" className="on">
              All
            </button>
          </div>
        </div>
        <div className="g g3">
          {state.projects.map((w) => {
            const done = w.tasks.filter((t) => t.done).length;
            return (
              <button
                type="button"
                key={w.id}
                className="ws-c"
                onClick={() => {
                  setSelected(w.id);
                  setTab("tasks");
                }}
              >
                <div className="top">
                  <Avatar name={w.company} image={w.image} />
                  <div>
                    <b>{w.name}</b>
                    <small>{w.company}</small>
                  </div>
                </div>
                <Progress value={percent(done, w.tasks.length)} />
                <small>
                  {done} of {w.tasks.length} tasks · {w.due}
                </small>
                <Pill
                  tone={w.status === "Completed" ? "d" : w.status === "In progress" ? "g" : "y"}
                  label={w.status}
                />
              </button>
            );
          })}
        </div>
      </>
    );
  }

  const done = project.tasks.filter((t) => t.done).length;
  const pct = percent(done, project.tasks.length);

  return (
    <>
      <Bt small tone="ghost" style={{ marginBottom: 12 }} onClick={() => setSelected(null)}>
        ← All workspaces
      </Bt>
      <div className="cd" style={{ marginBottom: 16 }}>
        <div className="sp" style={{ margin: 0 }}>
          <div className="li" style={{ padding: 0, border: 0 }}>
            <Avatar name={project.company} image={project.image} />
            <div>
              <b style={{ fontSize: 19 }}>{project.name}</b>
              <small>
                {project.company} · {project.due}
              </small>
            </div>
          </div>
          <Pill tone="g" label={project.status} />
        </div>
        <div
          style={{
            margin: "16px 0 6px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 13.5,
          }}
        >
          <span className="mut">
            {done} of {project.tasks.length} tasks done
          </span>
          <b style={{ color: "#0B5224" }}>{pct}%</b>
        </div>
        <Progress value={pct} />
      </div>
      <div className="sp">
        <div className="tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={tab === t.id ? "on" : undefined}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <Link className="bt o sm" href={viewHref("freelancer", "messages")}>
          <DashIcon name="chat" size={16} /> Message {project.company}
        </Link>
      </div>

      {tab === "tasks" ? (
        <div className="cd">
          {project.tasks.map((t, i) => (
            <label key={`${t.label}-${i}`} className={t.done ? "ws-t dn" : "ws-t"}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={(e) =>
                  dispatch({
                    type: "setTask",
                    project: project.id,
                    index: i,
                    done: e.target.checked,
                  })
                }
              />
              <span>{t.label}</span>
            </label>
          ))}
          <form onSubmit={addTask} style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <input
              className="in"
              placeholder="Add a task"
              aria-label="New task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <Bt small type="submit">
              Add
            </Bt>
          </form>
        </div>
      ) : null}

      {tab === "files" ? (
        <div className="cd">
          {project.files.map((f) => (
            <div className="li" key={f.name}>
              <span
                className="av"
                style={{ borderRadius: 12, background: "#E3F1E1", color: "#0B5224" }}
              >
                <DashIcon name="doc" />
              </span>
              <div>
                <b>{f.name}</b>
                <small>
                  {f.size} · {f.date}
                </small>
              </div>
              <Bt small tone="ghost" onClick={() => toast(`${f.name} opened (sample)`)}>
                Open
              </Bt>
            </div>
          ))}
          <div className="empty" style={{ padding: 18, marginTop: 12 }}>
            <p style={{ margin: 0 }}>
              Drop files here or <b style={{ color: "#0B5224" }}>browse</b>
            </p>
          </div>
        </div>
      ) : null}

      {tab === "notes" ? (
        <div className="cd">
          <label className="ap-vh" htmlFor="ws-notes">
            Private notes
          </label>
          <textarea
            id="ws-notes"
            className="in"
            placeholder="Private notes for this project. Only you can see them."
            defaultValue="Client prefers async updates on Mondays. Engineering lead: Seun."
          />
          <div className="mf" style={{ marginTop: 10 }}>
            <Bt small onClick={() => toast("Notes saved")}>
              Save notes
            </Bt>
          </div>
        </div>
      ) : null}
    </>
  );
};
