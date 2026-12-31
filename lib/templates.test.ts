import { describe, expect, it } from "vitest";
import { pageLoaders } from "@/constants/pages";
import type { LayoutChild } from "@/types/page";
import { missingBlocks, TEMPLATES } from "./templates";

// Text of every h1 to h3 in a stored layout tree
function layoutHeadings(node: LayoutChild): string[] {
  if (typeof node === "string") return [];
  const text = (c: LayoutChild): string =>
    typeof c === "string" ? c : (c.k ?? []).map(text).join("");
  const own = /^h[1-3]$/.test(node.t) ? [text(node).trim()] : [];
  return [...own, ...(node.k ?? []).flatMap(layoutHeadings)];
}

describe("page templates", () => {
  const slugs = Object.keys(pageLoaders);

  it("has templated pages", () => {
    expect(slugs.length).toBeGreaterThan(0);
  });

  it.each(slugs)("%s fits its template", async (slug) => {
    const { page } = await pageLoaders[slug]();
    expect(page.slug).toBe(slug);
    expect(TEMPLATES[page.template]).toBeDefined();
    expect(missingBlocks(page)).toEqual([]);
  });

  it.each(slugs)("%s has no heading that ends in a full stop", async (slug) => {
    const { page } = await pageLoaders[slug]();
    const titles = page.blocks.flatMap((b) => {
      if (b.type === "layout") return layoutHeadings(b.node);
      return "title" in b && b.title ? [b.title] : [];
    });
    expect(titles.filter((t) => /\.\s*$/.test(t))).toEqual([]);
  });

  it.each(slugs)("%s never uses the blocked image", async (slug) => {
    const { page } = await pageLoaders[slug]();
    expect(JSON.stringify(page)).not.toContain("p4.jpg");
  });
});
