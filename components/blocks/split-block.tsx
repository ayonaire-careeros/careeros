import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";
import type { SplitBlock as SplitData } from "@/types/page";
import { FaqList } from "./faq-list";
import { InquiryForm } from "./inquiry-form";
import { BlockHead, RichText } from "./shared";

function Side({ block, slug }: { block: SplitData; slug: string }) {
  const side = block.side;
  const dark = block.tone === "green";
  if (!side) return null;
  if (side.kind === "form") return <InquiryForm spec={side.form} page={slug} />;
  if (side.kind === "faq") return <FaqList items={side.items} />;
  if (side.kind === "chipGroups") {
    return (
      <Reveal stagger>
        {side.groups.map((g) => (
          <div key={g.title} className="border-line border-b py-7 first:pt-0">
            <h3 className="text-green m-0 text-[22px] font-semibold tracking-[-0.02em]">
              {g.title}
            </h3>
            <div className="mt-[18px] flex flex-wrap gap-[7px]">
              {g.chips.map((c) => (
                <span
                  key={c}
                  className="border-line rounded-[22px] border bg-white px-4 py-2.5 text-[15px] leading-[1.2] text-[#2e3b30]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    );
  }
  if (side.kind === "features") {
    return (
      <Reveal stagger className="flex flex-col">
        {side.items.map((it, i) => (
          <div
            key={it.num + it.title}
            className={cn(
              "grid grid-cols-[56px_1fr] gap-5 border-t py-[26px]",
              dark ? "border-cream/16" : "border-line",
              i === side.items.length - 1 &&
                (dark ? "border-b-cream/16 border-b" : "border-b-line border-b"),
            )}
          >
            <div
              className={cn("pt-1 text-[15px] font-semibold", dark ? "text-yellow" : "text-sage")}
            >
              {it.num}
            </div>
            <div>
              <h3
                className={cn(
                  "m-0 text-[22px] font-semibold tracking-[-0.015em]",
                  dark ? "text-cream" : "text-green",
                )}
              >
                {it.title}
              </h3>
              <p className={cn("m-0 mt-2 leading-[1.6]", dark ? "text-[#C9D6C3]" : "text-muted")}>
                <RichText text={it.text} />
              </p>
            </div>
          </div>
        ))}
      </Reveal>
    );
  }
  return (
    <Reveal className="border-line rounded-[26px] border bg-white p-[30px]">
      {side.title && (
        <p className="text-sage before:bg-yellow mb-3.5 inline-flex items-center gap-2.5 text-[12.5px] font-semibold tracking-[0.14em] uppercase before:h-0.5 before:w-[22px] before:content-['']">
          {side.title}
        </p>
      )}
      <ul className="m-0 grid list-none gap-1 p-0">
        {side.items.map((li) => (
          <li
            key={li}
            className="border-line text-green flex gap-3 border-b py-3.5 text-[16.5px] last:border-0"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-sage mt-1 flex-none"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            {li}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

// Intro copy on the left (sticky on wide screens) with a feature list, checklist, FAQ or form on
// the right
export const SplitBlock = ({ block, slug }: { block: SplitData; slug: string }) => {
  return (
    <div className="grid items-start gap-[70px] lg:grid-cols-[.9fr_1.1fr]">
      <div className="min-w-0 lg:sticky lg:top-[130px]">
        <BlockHead stacked header={block} tone={block.tone} withActions />
        {block.points?.map((point) => (
          <div key={point} className="wk-pt">
            <span className="ck">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-sage"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            {point}
          </div>
        ))}
        {block.details?.map((d) => (
          <div key={d.title} className="mt-[22px] flex items-start gap-3.5">
            <span className="mic bg-white">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: d.icon }}
              />
            </span>
            <div>
              <b className="text-green">{d.title}</b>
              <p className="text-muted mt-1 mb-0 leading-[1.55]">{d.text}</p>
            </div>
          </div>
        ))}
        {block.image && (
          <div className="relative mt-10 h-[300px] overflow-hidden rounded-[26px] bg-[#cfdcc9]">
            <Image src={block.image} alt="" fill sizes="520px" className="object-cover" />
          </div>
        )}
      </div>
      <div className="min-w-0">
        <Side block={block} slug={slug} />
      </div>
    </div>
  );
};
