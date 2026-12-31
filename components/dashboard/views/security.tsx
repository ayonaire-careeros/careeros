"use client";

import { useState, type FormEvent } from "react";
import { DashIcon } from "@/components/dashboard/icons";
import { Bt, Pill } from "@/components/dashboard/parts";
import { useWorkspace } from "@/components/dashboard/workspace-provider";

export function passwordError(current: string, next: string, confirm: string): string {
  if (!current) return "Enter your current password.";
  if (next.length < 8 || !/\d/.test(next))
    return "New password needs at least 8 characters and a number.";
  if (next !== confirm) return "The new passwords don’t match.";
  return "";
}

function Toggle({ on, label, onToggle }: { on: boolean; label: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="sw-tg"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
    />
  );
}

export const Security = () => {
  const { sessions: SESSIONS, accountEmail: ACCOUNT_EMAIL } = useWorkspace().data.account;
  const { data, state, dispatch, toast } = useWorkspace();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [sessions, setSessions] = useState(SESSIONS);

  function submit(e: FormEvent) {
    e.preventDefault();
    const message = passwordError(current, next, confirm);
    setError(message);
    if (message) return;
    setCurrent("");
    setNext("");
    setConfirm("");
    toast("Password updated");
  }

  const { tfa, alerts } = state.security;

  return (
    <div className="g g21">
      <div className="g" style={{ alignContent: "start" }}>
        <form className="cd" onSubmit={submit} noValidate>
          <h3 style={{ marginBottom: 14 }}>Change password</h3>
          <div className="fld">
            <label htmlFor="pw0">Current password</label>
            <input
              id="pw0"
              className="in"
              type="password"
              autoComplete="current-password"
              required
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
            />
          </div>
          <div className="g g2" style={{ gap: 14 }}>
            <div className="fld">
              <label htmlFor="pw1">New password</label>
              <input
                id="pw1"
                className="in"
                type="password"
                autoComplete="new-password"
                required
                value={next}
                onChange={(e) => setNext(e.target.value)}
              />
              <small className="h">At least 8 characters, with a number</small>
            </div>
            <div className="fld">
              <label htmlFor="pw2">Confirm new password</label>
              <input
                id="pw2"
                className="in"
                type="password"
                autoComplete="new-password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>
          </div>
          <small className="h" role="alert" style={{ color: "#A33A24", display: "block" }}>
            {error}
          </small>
          <div className="mf">
            <Bt type="submit">Update password</Bt>
          </div>
        </form>

        <div className="cd">
          <h3>Where you’re signed in</h3>
          {sessions.map((s, i) => (
            <div className="li" key={s.device}>
              <span
                className="av"
                style={{ borderRadius: 12, background: "#F4F1E4", color: "#0B5224" }}
              >
                <DashIcon name="layers" />
              </span>
              <div>
                <b>{s.device}</b>
                <small>
                  {s.place} · {s.when}
                </small>
              </div>
              {s.current ? (
                <Pill tone="g" label="Current" />
              ) : (
                <Bt
                  small
                  tone="ghost"
                  onClick={() => {
                    setSessions((list) => list.filter((_, j) => j !== i));
                    toast("Device signed out");
                  }}
                >
                  Sign out
                </Bt>
              )}
            </div>
          ))}
          <div className="mf" style={{ marginTop: 8 }}>
            <Bt
              small
              tone="outline"
              onClick={() => {
                setSessions((list) => list.filter((s) => s.current));
                toast("Signed out of all other devices");
              }}
            >
              Sign out of all other devices
            </Bt>
          </div>
        </div>
      </div>

      <div className="g" style={{ alignContent: "start" }}>
        <div className="cd">
          <h3>Two-step verification</h3>
          <p className="mut" style={{ margin: "6px 0 14px" }}>
            Ask for a code from your phone when you sign in on a new device.
          </p>
          <div className="li" style={{ border: 0, padding: 0 }}>
            <div>
              <b>{tfa ? "On" : "Off"}</b>
              <small>{tfa ? "Authenticator app" : "Recommended for all accounts"}</small>
            </div>
            <Toggle
              on={tfa}
              label="Two-step verification"
              onToggle={() => {
                dispatch({ type: "toggleSecurity", key: "tfa" });
                toast(tfa ? "Two-step verification turned off" : "Two-step verification turned on");
              }}
            />
          </div>
        </div>
        <div className="cd">
          <h3>Sign-in alerts</h3>
          <p className="mut" style={{ margin: "6px 0 14px" }}>
            Email me when someone signs in from a new device.
          </p>
          <div className="li" style={{ border: 0, padding: 0 }}>
            <div>
              <b>{alerts ? "On" : "Off"}</b>
            </div>
            <Toggle
              on={alerts}
              label="Sign-in alerts"
              onToggle={() => dispatch({ type: "toggleSecurity", key: "alerts" })}
            />
          </div>
        </div>
        <div className="cd">
          <h3>Account email</h3>
          <div className="li" style={{ border: 0, padding: "6px 0 0" }}>
            <div>
              <b style={{ whiteSpace: "normal", overflowWrap: "anywhere" }}>
                {ACCOUNT_EMAIL[data.kind]}
              </b>
              <small>Verified</small>
            </div>
            <Bt
              small
              tone="ghost"
              onClick={() => toast("We’ve sent a confirmation link to your new email (sample)")}
            >
              Change
            </Bt>
          </div>
        </div>
      </div>
    </div>
  );
};
