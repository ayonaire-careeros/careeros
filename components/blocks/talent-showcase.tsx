import Link from "@/components/ui/link";
import { Reveal } from "@/components/animations/reveal";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { talentApi } from "@/lib/api/endpoints/talent";
import type { TalentShowcaseBlock } from "@/types/page";
import { Actions, BlockHead, PageIcon } from "./shared";

// Cards for a handful of verified professionals, read through the talent service
export const TalentShowcase = async ({ block }: { block: TalentShowcaseBlock }) => {
  const people = (
    await Promise.all(
      block.people.map(async (p) => ({ extra: p, profile: await talentApi.getTalent(p.id) })),
    )
  ).flatMap((x) => (x.profile ? [{ ...x, profile: x.profile }] : []));
  const centred = block.align === "center";
  return (
    <>
      <BlockHead
        header={block}
        tone={block.tone}
        className="mb-12 [&_h2]:max-w-[940px] [&_h2]:text-[clamp(36px,4.8vw,64px)]"
        withActions={!centred}
      />
      <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {people.map(({ extra, profile: t }) => (
          <article
            key={t.id}
            className="border-line flex flex-col rounded-[22px] border bg-white px-[30px] py-8"
          >
            <div className="flex items-center gap-3.5">
              <Avatar name={t.name} size={52} />
              <div className="min-w-0 flex-1">
                <b className="text-green block text-[17px] font-semibold">{t.name}</b>
                <small className="text-muted text-[13.5px]">{t.role}</small>
              </div>
              <span
                className={cn(
                  "self-start rounded-xl px-2.5 py-[5px] text-[11.5px] whitespace-nowrap",
                  t.availability === "Available now"
                    ? "text-green bg-[#E7F0E2]"
                    : "bg-cream text-muted",
                )}
              >
                {t.availability}
              </span>
            </div>
            <div className="text-muted mt-[18px] grid gap-1.5 text-[13.5px]">
              <span className="flex items-center gap-2">
                <PageIcon name={extra.icon} size={15} />
                {t.location} · {extra.timezone}
              </span>
              <span className="flex items-center gap-2">
                <PageIcon name="talentLevel" size={15} />
                {t.years}+ years · {t.level}
              </span>
            </div>
            <div className="mt-[18px] flex flex-wrap gap-[7px]">
              {t.skills.map((s) => (
                <span
                  key={s}
                  className="bg-cream border-line rounded-[14px] border px-[11px] py-1.5 text-[12.5px] leading-[1.2] text-[#2E3B30]"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="text-green mt-4 flex items-center gap-3.5 text-[13.5px]">
              {extra.links.map((l) => (
                <Link
                  key={l}
                  href={`/freelancers/${t.id}`}
                  className="underline underline-offset-[3px]"
                >
                  {l}
                </Link>
              ))}
              <em className="ml-auto font-semibold not-italic">{t.rate}</em>
            </div>
            <div className="border-line mt-4 flex flex-wrap gap-1.5 border-t border-dashed pt-4">
              {extra.verifications.map((v) => (
                <span
                  key={v}
                  className="inline-flex items-center gap-[5px] rounded-[10px] bg-[#FBF3DF] px-[9px] py-1 text-[11.5px] text-[#7A5A0E]"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0B5224"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {v}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <Button
                href={`/freelancers/${t.id}`}
                size="sm"
                className="min-h-9! w-full justify-between py-0!"
              >
                View Profile
              </Button>
              <Button
                href="/post-job"
                variant="yellow"
                size="sm"
                className="min-h-9! w-full justify-between py-0!"
              >
                Match to a job
              </Button>
            </div>
          </article>
        ))}
      </Reveal>
      {block.footnote && (
        <p className="text-muted m-0 mt-6 text-center text-[13.5px] italic">{block.footnote}</p>
      )}
      {centred && block.actions && <Actions actions={block.actions} center className="mt-7" />}
    </>
  );
};
