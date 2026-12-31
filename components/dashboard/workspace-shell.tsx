"use client";

import Image from "next/image";
import Link from "@/components/ui/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { LogoMark } from "@/components/ui/logo-mark";
import {
  ACCOUNT_MENU,
  SIDEBAR_HELP,
  WORKSPACE_CHOICES,
  WORKSPACE_NOTES,
  WORKSPACE_SWITCH,
  WORKSPACE_VIEWS,
  viewHref,
} from "@/constants/dashboard";
import type { WorkspaceKind } from "@/types/dashboard";
import { DashIcon } from "./icons";
import { Avatar } from "./parts";
import { useDismiss } from "./use-dismiss";
import { useWorkspace } from "./workspace-provider";
import { sidebarBadges } from "./workspace-reducer";

const OTHER: Record<WorkspaceKind, WorkspaceKind> = {
  employer: "freelancer",
  freelancer: "employer",
};

// Sidebar, top bar and content frame of a workspace
export const WorkspaceShell = ({ children }: { children: ReactNode }) => {
  const { data, state, navOpen, setNavOpen } = useWorkspace();
  const { kind, user } = data;
  const pathname = usePathname();
  const views = WORKSPACE_VIEWS[kind];
  const current =
    views.find((v) => viewHref(kind, v.slug) === pathname) ??
    views.find((v) => v.slug !== "dashboard" && pathname.startsWith(viewHref(kind, v.slug))) ??
    views[0];
  const badges = sidebarBadges(kind, state);
  const help = SIDEBAR_HELP[kind];
  const other = OTHER[kind];

  const [wsOpen, setWsOpen] = useState(false);
  const [accOpen, setAccOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notesSeen, setNotesSeen] = useState(false);
  const wsRef = useRef<HTMLDivElement>(null);
  const accRef = useRef<HTMLDivElement>(null);
  const notesRef = useRef<HTMLDivElement>(null);
  const accButton = useRef<HTMLButtonElement>(null);
  const bellRef = useRef<HTMLButtonElement>(null);
  const wsRefs = useMemo(() => [wsRef], []);
  const notesRefs = useMemo(() => [notesRef, bellRef], []);
  const accRefs = useMemo(() => [accRef], []);

  useDismiss(wsOpen, wsRefs, () => setWsOpen(false));
  useDismiss(notesOpen, notesRefs, () => setNotesOpen(false));
  useDismiss(
    accOpen,
    accRefs,
    useCallback((reason) => {
      setAccOpen(false);
      if (reason === "escape") accButton.current?.focus();
    }, []),
  );

  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setNavOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [navOpen, setNavOpen]);

  const closeAll = () => {
    setNavOpen(false);
    setAccOpen(false);
    setNotesOpen(false);
    setWsOpen(false);
  };

  const otherChoice = WORKSPACE_CHOICES[other];
  const mine = WORKSPACE_CHOICES[kind];

  return (
    <>
      <a className="ap-skip" href="#workspace-main">
        Skip to content
      </a>
      <div className="ap">
        <aside className="ap-side" aria-label="Workspace">
          <Link className="ap-logo" href="/">
            <LogoMark width={34} />
            <span>cavaliers os</span>
          </Link>

          <div className="ap-ws" ref={wsRef}>
            <button
              type="button"
              className="ap-wsb"
              aria-expanded={wsOpen}
              aria-haspopup="true"
              onClick={() => setWsOpen((v) => !v)}
            >
              <span className="ap-wsl">{user.initials}</span>
              <span>
                <b>{user.workspace}</b>
                <small>{user.workspaceRole}</small>
              </span>
              <DashIcon name="chevron" size={16} stroke="#8A968B" />
            </button>
            {wsOpen ? (
              <div className="ap-wsm">
                <small>SWITCH WORKSPACE</small>
                <a className="on" aria-current="true">
                  <span className="ap-wsl">{mine.initials}</span>
                  <span>
                    <b>{mine.name}</b>
                    <small>{mine.role}</small>
                  </span>
                  <DashIcon name="check" size={16} stroke="#0B5224" />
                </a>
                <Link href={WORKSPACE_SWITCH[kind].href} onClick={closeAll}>
                  <span className="ap-wsl alt">{otherChoice.initials}</span>
                  <span>
                    <b>{otherChoice.name}</b>
                    <small>{otherChoice.role}</small>
                  </span>
                </Link>
                <Link href="/get-started" className="ap-wsc" onClick={closeAll}>
                  + Create Organisation
                </Link>
              </div>
            ) : null}
          </div>

          <nav className="ap-nav" aria-label="Workspace pages">
            {views.map((v) => {
              const badge = badges[v.slug];
              const on = v === current;
              return (
                <Link
                  key={v.slug}
                  onClick={closeAll}
                  href={viewHref(kind, v.slug)}
                  className={on ? "on" : undefined}
                  aria-current={on ? "page" : undefined}
                >
                  <DashIcon name={v.icon} />
                  <span>{v.label}</span>
                  {badge ? <em>{badge}</em> : null}
                </Link>
              );
            })}
          </nav>

          <div className="ap-up">
            <b>{help.title}</b>
            <p>{help.text}</p>
            <Link href={help.href}>{help.cta}</Link>
          </div>

          <div className="ap-me">
            <Avatar name={user.name} image={user.image} />
            <span>
              <b>{user.name}</b>
              <small>{user.role}</small>
            </span>
            <Link href="/login" title="Log out" aria-label="Log out">
              <DashIcon name="right" size={17} stroke="#5B6B5D" />
            </Link>
          </div>
        </aside>

        <div className="ap-main">
          <header className="ap-top">
            <button
              type="button"
              className="ap-burger"
              aria-label="Open menu"
              onClick={() => setNavOpen(true)}
            >
              <DashIcon name="menu" size={22} stroke="#0B5224" />
            </button>
            <div>
              <h1>{current.label}</h1>
              <small data-sub>{current.subtitle}</small>
            </div>
            <form className="ap-search" role="search" onSubmit={(e) => e.preventDefault()}>
              <DashIcon name="search" size={17} stroke="#8A968B" />
              <input
                placeholder={
                  kind === "freelancer"
                    ? "Search jobs, clients, messages…"
                    : "Search talent, jobs, contracts…"
                }
                aria-label="Search"
              />
            </form>
            <Link
              className="ap-sw"
              href={WORKSPACE_SWITCH[kind].href}
              aria-label={WORKSPACE_SWITCH[kind].short}
            >
              <DashIcon name="layers" size={16} stroke="#0B5224" />
              <span>{WORKSPACE_SWITCH[kind].short}</span>
            </Link>
            <button
              type="button"
              className="ap-bell"
              ref={bellRef}
              aria-label={notesSeen ? "Notifications" : "Notifications, 3 new"}
              aria-expanded={notesOpen}
              onClick={() => {
                setNotesOpen((v) => !v);
                setNotesSeen(true);
              }}
            >
              <DashIcon name="zap" stroke="#0B5224" />
              {notesSeen ? null : <i>3</i>}
            </button>
            <div className="ap-acc" ref={accRef}>
              <button
                type="button"
                className="ap-avb"
                ref={accButton}
                aria-haspopup="true"
                aria-expanded={accOpen}
                aria-label="Account menu"
                onClick={() => setAccOpen((v) => !v)}
              >
                <Image className="ap-av" src={user.image} alt="" width={40} height={40} />
                <DashIcon name="chevron" size={15} stroke="#0B5224" />
              </button>
              {accOpen ? (
                <div className="ap-accm" role="menu">
                  <div className="ap-acch">
                    <Image src={user.image} alt="" width={40} height={40} />
                    <span>
                      <b>{user.name}</b>
                      <small>{user.workspace}</small>
                    </span>
                  </div>
                  {ACCOUNT_MENU[kind].map((item) => (
                    <Link
                      key={item.href + item.label}
                      role="menuitem"
                      href={item.href}
                      onClick={closeAll}
                    >
                      <DashIcon name={item.icon} size={17} />
                      {item.label}
                    </Link>
                  ))}
                  <hr />
                  <Link role="menuitem" href={viewHref(kind, "security")} onClick={closeAll}>
                    <DashIcon name="lock" size={17} />
                    Security
                  </Link>
                  {kind === "employer" ? (
                    <Link role="menuitem" href={WORKSPACE_SWITCH[kind].href} onClick={closeAll}>
                      <DashIcon name="layers" size={17} />
                      {WORKSPACE_SWITCH[kind].short}
                    </Link>
                  ) : null}
                  <hr />
                  <Link role="menuitem" href="/login" className="out">
                    <DashIcon name="right" size={17} />
                    Log out
                  </Link>
                </div>
              ) : null}
            </div>
          </header>

          {notesOpen ? (
            <div className="ap-notes" ref={notesRef}>
              <h4>Notifications</h4>
              {WORKSPACE_NOTES[kind].map((note) => (
                <Link key={note.text} href={viewHref(kind, note.view)} onClick={closeAll}>
                  <i />
                  <span>
                    {note.text}
                    <small>{note.when}</small>
                  </span>
                </Link>
              ))}
            </div>
          ) : null}

          <main className="ap-view" id="workspace-main" key={pathname}>
            {children}
          </main>
        </div>
      </div>
      <div className="ap-scrim" onClick={() => setNavOpen(false)} />
    </>
  );
};
