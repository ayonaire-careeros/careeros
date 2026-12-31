import { describe, expect, it } from "vitest";
import { pageLoaders } from "@/constants/pages";
import type { MockApp } from "@/types/mock";
import type { PageBlock } from "@/types/page";

const HR_SLUGS = Object.keys(pageLoaders).filter((s) => s.startsWith("hr"));

function apps(blocks: PageBlock[]): MockApp[] {
  return blocks.flatMap((b) => {
    if (b.type === "hero" && b.mock) return [b.mock];
    if (b.type === "spotlight") return [b.app];
    if (b.type === "productTabs") return b.panes.map((p) => p.app);
    return [];
  });
}

describe("workforce management mock screens", () => {
  it.each(HR_SLUGS)("%s: every screen has one pane per tab and no empty pane", async (slug) => {
    const { page } = await pageLoaders[slug]();
    for (const app of apps(page.blocks)) {
      const expected = Math.max(app.tabs.length, 1);
      expect(app.panes).toHaveLength(expected);
      for (const pane of app.panes) expect(pane.length).toBeGreaterThan(0);
    }
  });
});
