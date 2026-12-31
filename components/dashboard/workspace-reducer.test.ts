import { describe, expect, it } from "vitest";
import { dashboardApi } from "@/lib/api/endpoints/dashboard";
import { initialState, sidebarBadges, workspaceReducer } from "./workspace-reducer";

const data = await dashboardApi.getWorkspace("employer");

describe("workspaceReducer", () => {
  it("saves and unsaves a job", () => {
    const s0 = initialState(data);
    expect(s0.saved.j1).toBe(true);
    const s1 = workspaceReducer(s0, { type: "toggleSaved", id: "j1" });
    expect(s1.saved.j1).toBe(false);
    expect(workspaceReducer(s1, { type: "toggleSaved", id: "j2" }).saved.j2).toBe(true);
  });

  it("publishes a job to the top and selects it", () => {
    const s = workspaceReducer(initialState(data), {
      type: "publishJob",
      job: {
        id: "n1",
        title: "Data Analyst",
        status: "Open",
        proposals: 0,
        shortlisted: 0,
        hired: 0,
        posted: "just now",
        pay: "$1,500 – $3,000 · Fixed price",
      },
    });
    expect(s.postedJobs[0].id).toBe("n1");
    expect(s.selectedJob).toBe("n1");
  });

  it("moves a freelancer to Hired without touching the others", () => {
    const s0 = initialState(data);
    const s1 = workspaceReducer(s0, { type: "setTalentStatus", id: "t1", status: "Hired" });
    expect(s1.talent.find((t) => t.id === "t1")?.status).toBe("Hired");
    expect(s1.talent.filter((t) => t.id !== "t1")).toEqual(s0.talent.filter((t) => t.id !== "t1"));
  });

  it("clears unread when a thread is opened and adds new people at the top", () => {
    const s0 = initialState(data);
    const unread = sidebarBadges("employer", s0).messages;
    expect(unread).toBeGreaterThan(0);
    const s1 = workspaceReducer(s0, { type: "selectThread", index: 0 });
    expect(s1.threads[0].unread).toBe(0);
    const s2 = workspaceReducer(s1, { type: "openThread", name: "New Person", role: "Freelancer" });
    expect(s2.threads[0].name).toBe("New Person");
    expect(s2.selectedThread).toBe(0);
  });

  it("appends messages to the selected thread", () => {
    const s = workspaceReducer(initialState(data), { type: "sendMessage", text: "Hello" });
    const last = s.threads[0].messages.at(-1);
    expect(last).toEqual({ from: "me", text: "Hello", time: "now" });
  });

  it("counts open jobs for employers and moving proposals for freelancers", () => {
    const s = initialState(data);
    expect(sidebarBadges("employer", s).jobs).toBe(
      s.postedJobs.filter((j) => j.status !== "Hired").length,
    );
    expect(sidebarBadges("freelancer", s).proposals).toBe(
      s.proposals.filter((p) => p.status === "Interview" || p.status === "Shortlisted").length,
    );
    expect(sidebarBadges("freelancer", s).jobs).toBe(0);
  });
});
