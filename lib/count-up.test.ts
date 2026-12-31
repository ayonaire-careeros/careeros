import { describe, expect, it } from "vitest";
import { parseCountValue } from "./count-up";

describe("parseCountValue", () => {
  it("keeps prefix and suffix", () => {
    expect(parseCountValue("$1,200+")).toEqual({
      prefix: "$",
      target: 1200,
      decimals: 0,
      suffix: "+",
    });
  });
  it("detects decimals", () => {
    expect(parseCountValue("4.5M")).toEqual({ prefix: "", target: 4.5, decimals: 1, suffix: "M" });
  });
  it("returns null when there is no number", () => {
    expect(parseCountValue("Many")).toBeNull();
  });
});
