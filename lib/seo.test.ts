import { describe, expect, it } from "vitest";
import { breadcrumbSchema, pageMetadata, shorten } from "./seo";

describe("seo helpers", () => {
  it("builds a canonical url and one brand suffix", () => {
    const meta = pageMetadata({ title: "About Us", description: "Who we are", path: "/about" });
    expect(meta.title).toEqual({ absolute: "About Us | Cavaliers OS" });
    expect(meta.alternates?.canonical).toBe("/about");
  });

  it("cuts long descriptions on a word", () => {
    const text = shorten("word ".repeat(60));
    expect(text.length).toBeLessThanOrEqual(160);
    expect(text.endsWith("word…")).toBe(true);
  });

  it("starts every breadcrumb at home", () => {
    const list = breadcrumbSchema([{ name: "Jobs", path: "/jobs" }]).itemListElement;
    expect(list.map((i) => i.name)).toEqual(["Home", "Jobs"]);
  });
});
