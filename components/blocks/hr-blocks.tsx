import Image from "next/image";
import Link from "@/components/ui/link";
import { Reveal } from "@/components/animations/reveal";
import { MockApp } from "@/components/product/mock-app";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import type { BandBlock, EcosystemBlock, MissionBlock, SpotlightBlock } from "@/types/page";
import { Actions, BlockHead, PageIcon } from "./shared";

function Tick({ size = 26, icon }: { size?: number; icon?: string }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#e7f0e2]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {icon ? (
        <PageIcon name={icon} size={15} />
      ) : (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0b5224"
          strokeWidth="3"
        >
          <path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

// A feature list beside a product preview
export const Spotlight = ({ block }: { block: SpotlightBlock }) => {
  return (
    <div className="grid items-center gap-16 min-[1001px]:grid-cols-[1fr_1.05fr]">
      <div className={cn("min-w-0", block.flip && "min-[1001px]:order-2")}>
        <BlockHead stacked header={block} tone={block.tone} />
        {block.chips && (
          <div className="mt-[26px] flex flex-wrap gap-2.5">
            {block.chips.map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </div>
        )}
        {block.features.length > 0 && (
          <Reveal
            stagger
            data-balance="grid"
            className={cn("mt-7 grid gap-3.5", block.columns === 2 && "sm:grid-cols-2")}
          >
            {block.features.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <Tick icon={f.icon} />
                <div>
                  <b className="text-green block text-[15.5px] font-semibold">{f.title}</b>
                  <p className="text-muted mt-[3px] mb-0 text-sm leading-[1.55]">{f.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        )}
        {block.points?.map((p) => (
          <div key={p} className="text-ink mt-[18px] flex items-center gap-3 text-[15.5px]">
            <Tick />
            {p}
          </div>
        ))}
        {block.actions && <Actions actions={block.actions} className="mt-[30px]" />}
        {block.footnote && (
          <p className="m-0 mt-[18px] text-[13px] text-[#6B7A6D]">{block.footnote}</p>
        )}
      </div>
      <Reveal className="min-w-0">
        <MockApp app={block.app} />
      </Reveal>
    </div>
  );
};

// Module cards around a hub: how the pieces of Cavaliers OS connect
export const Ecosystem = ({ block }: { block: EcosystemBlock }) => {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-12" />
      <div className="grid items-center gap-[30px] min-[1001px]:grid-cols-[240px_1fr]">
        <Reveal>
          <div className="mx-auto flex aspect-square w-[200px] flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#1d6b37,#0b5224)] text-white shadow-[0_0_0_14px_rgba(11,82,36,.08),0_0_0_30px_rgba(11,82,36,.04)] lg:w-full">
            <span className="bg-yellow mb-2.5 size-10 rounded-xl" aria-hidden="true" />
            <b className="text-xl">{block.hub.title}</b>
            <small className="text-yellow font-semibold tracking-[0.2em]">{block.hub.sub}</small>
          </div>
        </Reveal>
        <Reveal
          stagger
          balance="grid"
          className={cn(
            "grid gap-3.5",
            block.nodes.length % 4 === 0 || block.nodes.length === 2
              ? "grid-cols-2"
              : "min-[601px]:grid-cols-2 min-[1001px]:grid-cols-3",
          )}
        >
          {block.nodes.map((n) => (
            <Link
              key={n.title}
              href={n.href}
              className="border-line hover:border-green relative block rounded-[22px] border bg-white p-[22px] transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_20px_40px_-26px_rgba(11,82,36,.5)]"
            >
              <span className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-[#e7f0e2]">
                <PageIcon name={n.icon} size={20} />
              </span>
              <b className="text-green block text-base">{n.title}</b>
              <p className="text-muted mt-[5px] mb-0 text-[13.5px] leading-[1.5]">{n.text}</p>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0B5224"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="absolute top-[22px] right-[22px]"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
          ))}
        </Reveal>
      </div>
      {block.action && (
        <div className="mt-10 text-center">
          <Button href={block.action.href} variant={block.action.variant}>
            {block.action.label}
          </Button>
        </div>
      )}
    </>
  );
};

// Heading with buttons in a rounded panel
export const Band = ({ block }: { block: BandBlock }) => {
  return (
    <Reveal className="border-line flex flex-col items-start justify-between gap-10 rounded-[32px] border bg-white px-[50px] py-11 min-[1001px]:flex-row min-[1001px]:items-center">
      <div>
        <BlockHead stacked header={block} tone="white" />
        {block.note && <p className="text-muted mt-[18px] mb-0 text-[13px]">{block.note}</p>}
      </div>
      {block.actions && (
        <Actions actions={block.actions} className="mt-[34px] shrink-0 min-[1001px]:mt-0" />
      )}
    </Reveal>
  );
};

// Mission statement with a picture
export const Mission = ({ block }: { block: MissionBlock }) => {
  return (
    <div className="grid items-center gap-[60px] min-[1001px]:grid-cols-[1.1fr_.9fr] min-[1001px]:gap-[60px]">
      <div>
        {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
        <Heading as="h2" lines={[block.title]} accent={false} tone="green" className="text-title" />
        <p className="text-green mt-[26px] mb-0 text-[30px] leading-[1.35] tracking-[-0.01em]">
          {block.text}
        </p>
      </div>
      <Reveal className="relative h-[420px] overflow-hidden rounded-[30px]">
        <Image
          src={block.image}
          alt=""
          fill
          sizes="(min-width:1024px) 480px, 100vw"
          className="object-cover"
        />
      </Reveal>
    </div>
  );
};
