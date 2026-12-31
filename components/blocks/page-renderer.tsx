import { AfterBlock } from "./after-block";
import { BlockHead } from "./shared";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";
import type { PageBlock, PageContent, Tone } from "@/types/page";
import { AiPicker, AiPlans, AiTabs, Allowances, ToolGrid } from "./ai-blocks";
import { Band, Ecosystem, Mission, Spotlight } from "./hr-blocks";
import { Journey, ProductTabs, Tiers } from "./hr-client";
import { TalentShowcase } from "./talent-showcase";
import { FaqHub } from "./faq-hub";
import { Stories } from "./stories-block";
import { TabbedBlock } from "./tabbed-block";
import { CapabilitiesBlock } from "./capabilities-block";
import { PackageBuilder } from "./package-builder";
import { DirectoryBlock } from "./directory-block";
import { CardsBlock } from "./cards-block";
import { HeroBlock } from "./hero-block";
import {
  Cta,
  DataTable,
  GlanceGrid,
  Jobs,
  Legal,
  MarqueeStrip,
  Note,
  Pipeline,
  Statement,
  Stats,
} from "./misc-blocks";
import { FreelanceBoardSection } from "@/components/boards/freelance-board-section";
import { LayoutBehaviours } from "./layout-behaviours";
import { LayoutMatch } from "./layout-match";
import { boardsApi } from "@/lib/api/endpoints/boards";
import { LayoutRenderer } from "./layout-renderer";
import { SplitBlock } from "./split-block";
import { StepsBlock } from "./steps-block";
import { sectionClass } from "./shared";

function toneOf(block: PageBlock | undefined): Tone | "free" {
  if (!block) return "free";
  if (
    block.type === "hero" ||
    block.type === "marquee" ||
    block.type === "note" ||
    block.type === "layout" ||
    block.type === "freelanceBoard"
  )
    return "free";
  if (block.type === "cta") return "white";
  if (block.type === "legal") return "white";
  return block.tone;
}

// Vertical rhythm (.sec): 96px padding, 64px on phones and for the closing call to action
function padTop(block: PageBlock, prev: PageBlock | undefined): string {
  const tone = toneOf(block);
  const before = toneOf(prev);
  if ("spaced" in block && block.spaced) return "pt-16 min-[701px]:pt-24";
  // the closing call to action is a tight section, flush after a white one
  if (block.type === "cta") return before === "white" ? "pt-0" : "pt-16";
  // only a white section closes up under the hero
  if (before === "free")
    return prev?.type === "hero" && !prev.dark && tone === "white"
      ? "pt-8"
      : "pt-16 min-[701px]:pt-24";
  if (tone === before) return "pt-0";
  return "pt-16 min-[701px]:pt-24";
}

function renderBody(block: PageBlock, slug: string) {
  return (
    <>
      {renderContent(block, slug)}
      {"footer" in block && block.footer && <AfterBlock after={block.footer} />}
    </>
  );
}

function renderContent(block: PageBlock, slug: string) {
  switch (block.type) {
    case "cards":
      return <CardsBlock block={block} />;
    case "steps":
      return <StepsBlock block={block} />;
    case "split":
      return <SplitBlock block={block} slug={slug} />;
    case "statement":
      return <Statement block={block} />;
    case "stats":
      return <Stats block={block} />;
    case "talentShowcase":
      return <TalentShowcase block={block} />;
    case "spotlight":
      return <Spotlight block={block} />;
    case "productTabs":
      return <ProductTabs block={block} />;
    case "journey":
      return <Journey block={block} />;
    case "ecosystem":
      return <Ecosystem block={block} />;
    case "band":
      return <Band block={block} />;
    case "mission":
      return <Mission block={block} />;
    case "tiers":
      return <Tiers block={block} />;
    case "faqHub":
      return <FaqHub block={block} />;
    case "stories":
      return <Stories block={block} />;
    case "tabbed":
      return (
        <TabbedBlock
          tabs={block.tabs.map((t) => ({
            label: t.label,
            content: (
              <div className="grid gap-24">
                {t.blocks.map((b, i) => (
                  <div key={`${b.type}-${i}`}>{renderBody(b, slug)}</div>
                ))}
              </div>
            ),
          }))}
        />
      );
    case "directory":
      return (
        <>
          {block.title && <BlockHead header={block} tone={block.tone} className="mb-10" />}
          <DirectoryBlock spec={block.spec} />
        </>
      );
    case "glance":
      return <GlanceGrid block={block} />;
    case "aiPicker":
      return <AiPicker block={block} />;
    case "aiTabs":
      return <AiTabs block={block} />;
    case "allowances":
      return <Allowances block={block} />;
    case "capabilities":
      return <CapabilitiesBlock block={block} />;
    case "packageBuilder":
      return <PackageBuilder block={block} slug={slug} />;
    case "tools":
      return <ToolGrid block={block} />;
    case "aiPlans":
      return <AiPlans block={block} />;
    case "table":
      return <DataTable block={block} />;
    case "jobs":
      return <Jobs block={block} />;
    case "pipeline":
      return <Pipeline block={block} />;
    case "cta":
      return <Cta block={block} />;
    case "legal":
      return <Legal block={block} />;
    default:
      return null;
  }
}

// Renders a page's blocks in order
export const PageRenderer = async ({ page }: { page: PageContent }) => {
  // Only the marketplace layout has cards with a "Match to a job" button
  const matchJobs = page.slug === "marketplace" ? await boardsApi.listFinderJobs() : null;
  return (
    <>
      {page.blocks.some((b) => b.type === "layout") && <LayoutBehaviours />}
      {matchJobs && <LayoutMatch jobs={matchJobs} />}
      {page.blocks.map((block, i) => {
        const key = `${block.type}-${i}`;
        if (block.type === "hero") return <HeroBlock key={key} block={block} slug={page.slug} />;
        if (block.type === "marquee") return <MarqueeStrip key={key} block={block} />;
        if (block.type === "note") return block.inside ? null : <Note key={key} block={block} />;
        if (block.type === "layout")
          return (
            <div key={key} data-board className="contents">
              <LayoutRenderer node={block.node} />
            </div>
          );
        if (block.type === "freelanceBoard")
          return (
            <div key={key} data-board className="contents">
              <FreelanceBoardSection block={block} />
            </div>
          );
        const prev = page.blocks[i - 1];
        const next = page.blocks[i + 1];
        const tone = toneOf(block);
        const id = "id" in block ? block.id : undefined;
        const pad = "pad" in block ? block.pad : undefined;
        return (
          <section
            key={key}
            id={id}
            style={pad && { paddingTop: pad.top, paddingBottom: pad.bottom }}
            className={cn(
              block.type === "cta" ? "pb-16" : "pb-16 min-[701px]:pb-24",
              tone !== "free" && sectionClass[tone],
              padTop(block, prev),
            )}
          >
            <Container>
              {renderBody(block, page.slug)}
              {next?.type === "note" && next.inside && <Note block={next} />}
            </Container>
          </section>
        );
      })}
    </>
  );
};
