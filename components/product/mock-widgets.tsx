"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { MockAvatar, MockPill, MockWidget } from "@/types/mock";

function Av({ a }: { a: MockAvatar }) {
  return (
    <span className="mock-av" style={{ background: a.color }} aria-hidden="true">
      {a.initials}
    </span>
  );
}

function Pill({ p }: { p: MockPill }) {
  return <span className={cn("mock-pill", `mock-pill-${p.tone}`)}>{p.text}</span>;
}

function Checklist({ items }: { items: { text: string; done: boolean }[] }) {
  const [done, setDone] = useState(items.map((i) => i.done));
  return (
    <div className="mock-check">
      {items.map((it, i) => (
        <label key={it.text} className="mock-ci" data-done={done[i]}>
          <input
            type="checkbox"
            className="sr-only"
            checked={done[i]}
            onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
          />
          <span className="mock-box" aria-hidden="true" />
          {it.text}
        </label>
      ))}
    </div>
  );
}

type BoardColumns = Extract<MockWidget, { kind: "board" }>["columns"];

// Task board: cards can be dragged from one column to another
function Board({ columns }: { columns: BoardColumns }) {
  const [cols, setCols] = useState(columns);
  const [dragged, setDragged] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);

  const drop = (target: string) => {
    setOver(null);
    const card = cols.flatMap((c) => c.cards).find((c) => c.title === dragged);
    const from = cols.find((c) => c.cards.some((x) => x.title === dragged));
    if (!card || !from || from.title === target) return;
    setCols((list) =>
      list.map((col) => {
        const cards =
          col.title === target
            ? [...col.cards, card]
            : col.cards.filter((x) => x.title !== card.title);
        // The shown total can be larger than the cards on screen, so only the difference moves
        const count = String(Number(col.count) + cards.length - col.cards.length);
        return { ...col, cards, count };
      }),
    );
  };

  return (
    <div className="mock-board">
      {cols.map((col) => (
        <div
          key={col.title}
          className={cn("mock-bcol", over === col.title && "is-over")}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(col.title);
          }}
          onDragLeave={() => setOver(null)}
          onDrop={(e) => {
            e.preventDefault();
            drop(col.title);
          }}
        >
          <div className="mock-bh">
            {col.title} <span>{col.count}</span>
          </div>
          {col.cards.map((c) => (
            <div
              key={c.title}
              className="mock-card"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", c.title);
                setDragged(c.title);
              }}
              onDragEnd={() => setOver(null)}
            >
              <b>{c.title}</b>
              <div className="mock-cm">
                {c.avatar && <Av a={c.avatar} />}
                {c.pill && <Pill p={c.pill} />}
                <small>{c.date}</small>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// Draws one piece of a pretend app screen from data
export const MockWidgetView = ({ w }: { w: MockWidget }) => {
  switch (w.kind) {
    case "text":
      return w.tag === "h3" ? (
        <h3 className="text-green m-0 text-lg font-semibold">{w.text}</h3>
      ) : (
        <p className="text-muted m-0 text-[13px]">{w.text}</p>
      );
    case "kpis":
      return (
        <div className="mock-kpis">
          {w.items.map((k) => (
            <div key={k.label} className="mock-kpi">
              <small>{k.label}</small>
              <b>{k.value}</b>
              {k.delta && <em>{k.delta}</em>}
            </div>
          ))}
        </div>
      );
    case "list":
      return (
        <div className="mock-list">
          {w.rows.map((r) => (
            <div key={r.title} className="mock-row">
              <Av a={r} />
              <div className="mock-rt">
                <b>{r.title}</b>
                <small>{r.sub}</small>
                {r.progress !== undefined && (
                  <div className="mock-track mock-track-sm">
                    <i style={{ width: `${r.progress}%` }} />
                  </div>
                )}
              </div>
              {r.pill && <Pill p={r.pill} />}
              {r.amount && <b className="mock-amt">{r.amount}</b>}
            </div>
          ))}
        </div>
      );
    case "stages":
      return (
        <div className="mock-stages">
          {w.steps.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "mock-st",
                s.state === "done" && "mock-st-done",
                s.state === "on" && "mock-st-on",
              )}
            >
              <span>{i + 1}</span>
              <small>{s.label}</small>
            </div>
          ))}
        </div>
      );
    case "lines":
      return (
        <div className="mock-lines">
          {w.rows.map((r) => (
            <div key={r.label} className={cn("mock-ln", r.total && "mock-ln-total")}>
              <span>{r.label}</span>
              <b>{r.value}</b>
            </div>
          ))}
        </div>
      );
    case "bars":
      return (
        <div className="mock-bars">
          {w.items.map((b) => (
            <div key={b.label}>
              <div className="mock-bl">
                <span>{b.label}</span>
                <b>{b.value}</b>
              </div>
              <div className="mock-track">
                <i style={{ width: `${b.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      );
    case "greet":
      return (
        <div className="mock-greet">
          <b>{w.title}</b>
          <small>{w.sub}</small>
        </div>
      );
    case "quick":
      return (
        <div className="mock-qa">
          {w.items.map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
      );
    case "chips":
      return (
        <div className="mock-jcs">
          {w.items.map((i) => (
            <span key={i} className="mock-pill mock-pill-n">
              {i}
            </span>
          ))}
        </div>
      );
    case "okr":
      return (
        <div className={cn("mock-okr", w.active && "mock-okr-on")} style={{ marginLeft: w.indent }}>
          <b>{w.title}</b>
          <small>{w.sub}</small>
          {w.percent !== null && (
            <div className="mock-track mock-track-sm">
              <i style={{ width: `${w.percent}%` }} />
            </div>
          )}
        </div>
      );
    case "chart":
      return (
        <div className="mock-chart">
          {w.cols.map((c) => (
            <div key={c.label} className="mock-col">
              <i style={{ height: `${c.height}%` }} />
              <small>{c.label}</small>
            </div>
          ))}
        </div>
      );
    case "org":
      return (
        <div className="mock-org">
          <div className="mock-on mock-on-top">
            <Av a={w.top} />
            <b>{w.top.name}</b>
            <small>{w.top.role}</small>
          </div>
          <div className="mock-ol" />
          <div className="mock-okids">
            {w.reports.map((r) => (
              <div key={r.name} className="mock-on">
                <Av a={r} />
                <b>{r.name}</b>
                <small>{r.role}</small>
              </div>
            ))}
          </div>
        </div>
      );
    case "checklist":
      return <Checklist items={w.items} />;
    case "schedule":
      return (
        <div className="mock-sched">
          <div className="mock-sr">
            <span />
            {w.days.map((d) => (
              <small key={d}>{d}</small>
            ))}
          </div>
          {w.rows.map((r) => (
            <div key={r.name} className="mock-sr">
              <span>
                <Av a={r} />
                {r.name}
              </span>
              {r.cells.map((c, i) => (
                <i key={i} className={c.shift ? `mock-s${c.shift}` : undefined}>
                  {c.text}
                </i>
              ))}
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="mock-tbl">
          <div className="mock-tr mock-tr-head">
            {w.head.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          {w.rows.map((r, i) => (
            <div key={i} className="mock-tr">
              {r.map((c, j) => (
                <span key={j}>
                  {c.avatar && <Av a={c.avatar} />}
                  {c.bold ? <b>{c.text}</b> : c.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    case "feed":
      return (
        <div className="mock-feed">
          {w.items.map((f) => (
            <div key={f.title} className="mock-fi">
              <Av a={f} />
              <div>
                <b>{f.title}</b>
                <small>{f.sub}</small>
              </div>
            </div>
          ))}
        </div>
      );
    case "phone":
      return (
        <div className="mock-phone">
          <div className="mock-notch" />
          {w.widgets.map((x, i) => (
            <MockWidgetView key={i} w={x} />
          ))}
        </div>
      );
    case "phoneHead":
      return (
        <div className="mock-ph">
          <small>{w.small}</small>
          <b>{w.value}</b>
          <span>{w.text}</span>
        </div>
      );
    case "board":
      return <Board columns={w.columns} />;
    case "form":
      return (
        <div className="mock-form">
          {w.fields.map((f) => (
            <div key={f.label} className="mock-fl">
              <small>{f.label}</small>
              <b>{f.value}</b>
            </div>
          ))}
          <span className="mock-btn">{w.button}</span>
        </div>
      );
    case "button":
      return <span className="mock-btn">{w.text}</span>;
    case "fx":
      return (
        <div className="mock-fx">
          <div>
            <small>{w.send.label}</small>
            <b>
              {w.send.value} <em>{w.send.currency}</em>
            </b>
          </div>
          <div className="mock-fxr">
            {w.rate} <small>{w.rateNote}</small>
          </div>
          <div>
            <small>{w.get.label}</small>
            <b>{w.get.value}</b>
          </div>
          {w.lines && (
            <div className="mock-lines">
              {w.lines.map((l) => (
                <div key={l.label} className="mock-ln">
                  <span>{l.label}</span>
                  <b>{l.value}</b>
                </div>
              ))}
            </div>
          )}
          {w.note && <small>{w.note}</small>}
        </div>
      );
    case "progress":
      return (
        <div className="mock-prog">
          <span>{w.label}</span>
          <div className="mock-track">
            <i style={{ width: `${w.percent}%` }} />
          </div>
          <b>{w.value}</b>
        </div>
      );
    case "profile":
      return (
        <div className="mock-prof">
          <Av a={w} />
          <div>
            <b>{w.name}</b>
            <small>{w.sub}</small>
          </div>
        </div>
      );
    case "gantt":
      return (
        <div className="mock-gantt">
          <div className="mock-gr">
            <span />
            <div className="mock-gm">
              {w.months.map((m) => (
                <small key={m}>{m}</small>
              ))}
            </div>
          </div>
          {w.rows.map((r) => (
            <div key={r.label} className="mock-gr">
              <span>{r.label}</span>
              <div className="mock-gt">
                <i style={{ left: `${r.left}%`, width: `${r.width}%` }} />
              </div>
            </div>
          ))}
        </div>
      );
    case "docs":
      return (
        <div className="mock-docs">
          {w.items.map((d) => (
            <div key={d.label} className="mock-doc">
              <span>{d.label}</span>
              <small>{d.state}</small>
            </div>
          ))}
        </div>
      );
    case "chat":
      return (
        <div className="mock-chat">
          {w.messages.map((m, i) => (
            <div key={i} className={cn("mock-msg", m.me && "mock-me")}>
              <Av a={m} />
              <p>
                <b>{m.name}</b> {m.text}
              </p>
            </div>
          ))}
        </div>
      );
  }
};
