import { describe, expect, it } from "vitest";
import { splitWords } from "./heading.logic";

describe("splitWords", () => {
  it("separates words and spaces", () => {
    expect(splitWords("Hire faster")).toEqual([
      { type: "word", text: "Hire" },
      { type: "space" },
      { type: "word", text: "faster" },
    ]);
  });
  it("keeps punctuation attached to its word", () => {
    expect(splitWords("Hello, world")[0]).toEqual({ type: "word", text: "Hello," });
  });
});

describe("splitWords accent markers", () => {
  it("marks only the wrapped words as accent", () => {
    const parts = splitWords("Hire **manage your team** today");
    const accented = parts
      .filter((p) => p.type === "word" && p.accent)
      .map((p) => p.type === "word" && p.text);
    expect(accented).toEqual(["manage", "your", "team"]);
    expect(parts.filter((p) => p.type === "word").map((p) => p.type === "word" && p.text)).toEqual([
      "Hire",
      "manage",
      "your",
      "team",
      "today",
    ]);
  });
});
