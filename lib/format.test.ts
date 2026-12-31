import { describe, expect, it } from "vitest";
import { initials } from "./format";

describe("initials", () => {
  it("uses the first letters of the first two words", () => {
    expect(initials("Ada Lovelace")).toBe("AL");
    expect(initials("Ada Byron Lovelace")).toBe("AB");
  });
  it("handles a single name and extra spaces", () => {
    expect(initials("  ada ")).toBe("A");
  });
});
