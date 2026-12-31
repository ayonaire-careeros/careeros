import { describe, expect, it } from "vitest";
import { nextWorkingDays } from "./freelancer-profile-view";

describe("nextWorkingDays", () => {
  it("skips weekends and starts tomorrow", () => {
    const friday = new Date(2026, 0, 2, 10); /* Fri 2 Jan 2026 */
    const days = nextWorkingDays(friday);
    expect(days).toHaveLength(5);
    expect(days.map((d) => d.getDay())).toEqual([1, 2, 3, 4, 5]);
  });
});
