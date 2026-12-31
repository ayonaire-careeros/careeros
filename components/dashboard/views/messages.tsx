"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { DashIcon } from "@/components/dashboard/icons";
import { Avatar, Bt } from "@/components/dashboard/parts";
import { useWorkspace } from "@/components/dashboard/workspace-provider";

const REPLY = "Thanks — got it. I’ll get back to you shortly.";

export const Messages = () => {
  const { state, dispatch, toast } = useWorkspace();
  const [text, setText] = useState("");
  const bubbles = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const thread = state.threads[state.selectedThread];
  const count = thread?.messages.length ?? 0;

  // Opening a conversation marks it as read
  useEffect(() => {
    dispatch({ type: "selectThread", index: state.selectedThread });
    // Only when the first thread is shown; later clicks dispatch themselves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = bubbles.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [count, state.selectedThread]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  if (!thread) return null;

  function send(e: FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    const index = state.selectedThread;
    dispatch({ type: "sendMessage", text: value });
    setText("");
    timers.current.push(
      setTimeout(() => dispatch({ type: "reply", thread: index, text: REPLY }), 1500),
    );
  }

  return (
    <div className="cd msg">
      <div className="thl">
        {state.threads.map((t, i) => (
          <button
            key={t.name}
            type="button"
            className={i === state.selectedThread ? "on" : undefined}
            onClick={() => dispatch({ type: "selectThread", index: i })}
          >
            <Avatar name={t.name} image={t.image} />
            <div>
              <b>{t.name}</b>
              <small>{t.messages[t.messages.length - 1]?.text}</small>
            </div>
            {t.unread ? <em>{t.unread}</em> : null}
          </button>
        ))}
      </div>
      <div className="conv">
        <header>
          <Avatar name={thread.name} image={thread.image} />
          <div>
            <b>{thread.name}</b>
            <small>{thread.role}</small>
          </div>
          <Bt small tone="outline" onClick={() => toast("Call scheduled for Friday, 2:00pm WAT")}>
            <DashIcon name="cal" size={16} /> Schedule call
          </Bt>
        </header>
        <div className="bub" ref={bubbles}>
          {thread.messages.map((m, i) => (
            <p key={i} className={m.from === "me" ? "me" : undefined}>
              {m.text}
              <small>{m.time}</small>
            </p>
          ))}
        </div>
        <form className="send" onSubmit={send}>
          <input
            className="in"
            placeholder="Write a message…"
            aria-label="Message"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Bt type="submit">Send</Bt>
        </form>
      </div>
    </div>
  );
};
