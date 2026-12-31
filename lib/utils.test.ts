import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("joins class names and skips falsy values", () => {
    expect(cn("a", false, undefined, "b")).toBe("a b");
  });

  it("lets the last conflicting Tailwind class win", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});

describe("cn with custom text sizes", () => {
  it("keeps a custom size next to a colour class", () => {
    expect(cn("text-display", "text-green")).toBe("text-display text-green");
  });
  it("still replaces one custom size with another", () => {
    expect(cn("text-display", "text-title")).toBe("text-title");
  });
});
