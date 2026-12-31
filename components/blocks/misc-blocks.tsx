import Link from "@/components/ui/link";
import { ArrowUpRight } from "@/components/ui/icon";
import { Reveal } from "@/components/animations/reveal";
import { Marquee } from "@/components/animations/marquee";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";
import type {
  GlanceBlock,
  CtaBlock as CtaData,
  JobsBlock,
  LegalBlock as LegalData,
  MarqueeBlock,
  NoteBlock as NoteData,
  PipelineBlock,
  StatementBlock,
  StatsBlock,
  TableBlock,
} from "@/types/page";
import { Actions, BlockHead, RichText } from "./shared";

export const MarqueeStrip = ({ block }: { block: MarqueeBlock }) => {
  return (
    <div className="border-line border-y bg-white py-[22px]">
      <Marquee
        label="Roles and specialisms we cover"
        items={block.items.map((t) => (
          <span
            key={t}
            className="text-green flex items-center gap-14 text-2xl font-medium tracking-[-0.02em]"
          >
            {t}
            <span aria-hidden="true" className="text-yellow text-base">
              ✦
            </span>
          </span>
        ))}
      />
    </div>
  );
};

export const Statement = ({ block }: { block: StatementBlock }) => {
  return (
    <Reveal className="py-5 text-center">
      <BlockHead
        header={{ ...block, align: "center" }}
        tone={block.tone}
        withActions
        className="[&_h2]:text-[clamp(36px,4.8vw,64px)]"
      />
    </Reveal>
  );
};

export const Stats = ({ block }: { block: StatsBlock }) => {
  const dark = block.tone === "green";
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-14" />
      <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {block.items.map((s) => (
          <div
            key={s.label}
            className={cn(
              "rounded-3xl border p-[30px]",
              dark ? "border-cream/16 bg-white/5" : "border-line bg-white",
            )}
          >
            <b className="text-yellow block text-[clamp(44px,5vw,68px)] leading-none font-semibold tracking-[-0.04em]">
              {s.value}
            </b>
            <span
              className={cn(
                "mt-3.5 block text-[17px] font-semibold",
                dark ? "text-cream" : "text-green",
              )}
            >
              {s.label}
            </span>
            {s.text && (
              <small
                className={cn(
                  "mt-1.5 block text-sm leading-[1.5]",
                  dark ? "text-[#C9D6C3]" : "text-muted",
                )}
              >
                {s.text}
              </small>
            )}
          </div>
        ))}
      </Reveal>
      {block.footnote && (
        <p className="mt-[22px] mb-0 text-[13px] text-[#A9BBA4]">{block.footnote}</p>
      )}
    </>
  );
};

export const DataTable = ({ block }: { block: TableBlock }) => {
  return (
    <>
      {block.compact ? (
        <BlockHead
          stacked
          header={block}
          tone={block.tone}
          className="mb-[30px] max-w-[760px] [&_p]:mt-3"
        />
      ) : (
        <BlockHead header={block} tone={block.tone} className="mb-14" withActions />
      )}
      <Reveal className="border-line overflow-x-auto rounded-3xl border bg-white">
        <table className="w-full border-collapse text-[15px]">
          <thead>
            <tr>
              {block.head.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className="border-line text-green border-b px-[18px] py-4 text-left text-sm"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((r, i) => (
              <tr key={i} className="hover:bg-cream">
                {r.map((c, j) => (
                  <td
                    key={j}
                    className={cn(
                      "border-line border-b px-[18px] py-4 text-left last-of-type:border-b",
                      j !== 0 && "text-muted",
                      j === 0 &&
                        (block.compact ? "text-green font-semibold" : "font-medium text-[#2E3B30]"),
                    )}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      {block.note && (
        <p className="text-muted mt-[18px] mb-0 text-[13.5px] leading-[1.55]">{block.note}</p>
      )}
    </>
  );
};

export const Jobs = ({ block }: { block: JobsBlock }) => {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-14" withActions />
      <Reveal stagger className="grid gap-3.5">
        {block.jobs.map((j) => (
          <Link
            key={j.title}
            href={j.href}
            data-notilt
            className="group border-line relative flex items-center justify-between gap-5 overflow-hidden rounded-[22px] border bg-white px-6 py-[22px] [transition:transform_.4s_var(--ease),box-shadow_.4s,border-color_.3s] hover:border-[#B9C7B2]"
          >
            <span
              aria-hidden="true"
              className="bg-yellow absolute top-0 bottom-0 left-0 w-1 origin-top scale-y-0 transition-[scale] duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:scale-y-100"
            />
            <div className="min-w-0">
              <h3 className="text-green m-0 text-[19px] font-semibold tracking-[-0.01em] transition-[translate] duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:translate-x-1.5">
                {j.title}
              </h3>
              <div className="text-muted mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                {j.meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
            <span className="btn btn-outline btn-sm shrink-0" aria-hidden="true">
              Apply
              <span className="btn-i">
                <ArrowUpRight className="text-white" />
              </span>
            </span>
          </Link>
        ))}
      </Reveal>
    </>
  );
};

export const Pipeline = ({ block }: { block: PipelineBlock }) => {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-14" />
      <div data-pipe className="flex flex-wrap justify-center gap-2.5">
        {block.steps.map((s, i) => (
          <span key={s} className="flex items-center gap-2.5">
            <span
              data-stage
              className="ink border-line text-green rounded-2xl border bg-white px-5 py-3.5 font-semibold transition-colors duration-500"
            >
              {s}
            </span>
            {i < block.steps.length - 1 && (
              <em aria-hidden="true" className="text-yellow text-xl not-italic">
                →
              </em>
            )}
          </span>
        ))}
      </div>
    </>
  );
};

export const Note = ({ block }: { block: NoteData }) => {
  // a small italic line under the cards instead of the yellow box
  if (block.plain) {
    return (
      <p
        className={cn(
          "text-muted mt-6 mb-0 w-full text-[13.5px] italic",
          block.plain === "center" && "text-center",
        )}
      >
        {block.text}
      </p>
    );
  }
  return (
    <div
      className={cn(
        "mx-auto mt-[30px]",
        block.inside ? "w-full" : "w-[min(var(--w),calc(100%-48px))]",
      )}
    >
      <p className="border-yellow/40 bg-yellow/12 m-0 flex items-start gap-2.5 rounded-2xl border px-5 py-4 text-[14.5px] leading-[1.55] text-[#4a4a2a]">
        {!block.inside && (
          // allowed to shrink: on a phone the shield closes up to a small dot, as designed
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0B5224"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        )}
        {block.text}
      </p>
    </div>
  );
};

// Closing call to action: dark green panel with a dashed ring and yellow glow
export const Cta = ({ block }: { block: CtaData }) => {
  return (
    <div
      data-grow
      className="bg-green relative isolate overflow-hidden rounded-[40px] px-6 py-16 text-center sm:px-[60px] sm:py-24"
    >
      <div
        aria-hidden="true"
        className="border-yellow/30 pointer-events-none absolute -top-[200px] left-1/2 -z-10 -ml-[450px] size-[900px] rounded-full border border-dashed"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[100px] left-1/2 -z-10 -ml-[350px] size-[700px] rounded-full bg-[radial-gradient(circle,rgba(237,172,38,.22),rgba(237,172,38,0)_62%)]"
      />
      <div className="mx-auto max-w-[860px]">
        {block.title && (
          <Heading lines={[block.title]} accent={false} tone="cream" className="text-cta" />
        )}
        {block.lead?.map((l) => (
          <p key={l} className="text-lead mx-auto mt-[18px] mb-0 max-w-[640px] text-[#C9D6C3]">
            <RichText text={l} />
          </p>
        ))}
        {block.actions && <Actions actions={block.actions} center className="mt-10" />}
      </div>
    </div>
  );
};

export const Legal = ({ block }: { block: LegalData }) => {
  return (
    <div className="-mb-8 grid items-start gap-12 lg:grid-cols-[260px_1fr] lg:gap-[60px]">
      <nav
        aria-label="On this page"
        className="sticky top-[130px] flex flex-col gap-1 max-lg:hidden"
      >
        {block.toc.map((t) => (
          <a
            key={t.href}
            href={t.href}
            className="text-muted hover:text-green hover:bg-cream rounded-xl px-3.5 py-2.5 text-[15px] transition-colors"
          >
            {t.label}
          </a>
        ))}
      </nav>
      <div className="max-w-[760px]">
        <p className="m-0 text-[16.5px] leading-[1.75] text-[#3b4a3d]">{block.updated}</p>
        {block.sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-32">
            <h2 className="text-green mt-11 mb-3 text-[26px] font-semibold tracking-[-0.02em]">
              {s.title}
            </h2>
            {s.body.map((b, i) =>
              "p" in b ? (
                <p key={i} className="my-3 text-[16.5px] leading-[1.75] text-[#3b4a3d]">
                  <RichText text={b.p} />
                </p>
              ) : (
                <ul
                  key={i}
                  className="my-3 list-disc pl-6 text-[16.5px] leading-[1.75] text-[#3b4a3d]"
                >
                  {b.ul.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </div>
    </div>
  );
};

// Short question-and-answer tiles ("Who is it for?", "What can you expect?")
export const GlanceGrid = ({ block }: { block: GlanceBlock }) => {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-12" />
      <Reveal
        stagger
        className="border-line bg-line grid gap-px overflow-hidden rounded-[26px] border lg:grid-cols-3"
      >
        {block.items.map((g) => (
          <div key={g.title} className="bg-white p-[30px]">
            <b className="text-sage mb-3 block text-[13px] tracking-[0.08em] uppercase">
              {g.title}
            </b>
            <p className="text-green m-0 text-[18px] leading-normal font-medium">{g.text}</p>
          </div>
        ))}
      </Reveal>
    </>
  );
};
