import Link from "@/components/ui/link";
import { ArrowUpRight } from "@/components/ui/icon";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";
import type { FinalCtaContent } from "@/types/home";

// Closing call to action: a green card with a centred headline and three audience entry points
export const FinalCtaSection = ({ content }: { content: FinalCtaContent }) => {
  return (
    <section aria-labelledby="final-cta-title" className="bg-white pt-10 pb-16">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-0">
        <div
          data-grow
          className="bg-green text-cream relative isolate overflow-hidden rounded-[40px] px-6 py-16 text-center sm:px-14 sm:pt-[122px] sm:pb-[100px]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(40%_55%_at_50%_45%,rgba(237,172,38,.32),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="fx-orb border-yellow/25 absolute top-1/2 left-1/2 -z-10 size-[min(900px,140%)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed [animation-duration:80s]"
          />
          <span id="final-cta-title" className="sr-only">
            {content.title}
          </span>
          <div className="mx-auto max-w-[820px]">
            <Heading
              size="display"
              lines={[content.title]}
              accent={false}
              tone="cream"
              className="text-cta"
            />
          </div>
          <p className="mx-auto mt-6 mb-0 max-w-[640px] text-[19px] leading-[1.6] text-[#C9D6C3]">
            {content.text}
          </p>
          <ul className="m-0 mx-auto mt-[44px] flex max-w-[1076px] list-none flex-col gap-4 p-0 sm:flex-row sm:justify-center">
            {content.audiences.map((a, i) => (
              <li data-notilt key={a.kicker} className="flex-1">
                <Link
                  href={a.href}
                  className={cn(
                    "group flex items-center justify-between gap-4 rounded-3xl px-6 py-[22px] text-left transition-[background-color,box-shadow] duration-500 hover:shadow-[0_40px_70px_-40px_rgba(11,82,36,.55)]",
                    i === 0 && "bg-yellow text-green",
                    i === 1 && "bg-cream text-green",
                    i === 2 && "text-cream border border-white/25 hover:bg-white/10",
                  )}
                >
                  <span>
                    <span
                      className={cn(
                        "block text-[11px] font-semibold tracking-[0.12em]",
                        i === 0 && "text-green",
                        i === 1 && "text-sage",
                        i === 2 && "text-yellow",
                      )}
                    >
                      {a.kicker}
                    </span>
                    <span className="mt-1 block text-[20px] leading-9 font-semibold">
                      {a.label}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "flex size-9 flex-none items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45",
                      i === 2 ? "bg-yellow text-green" : "bg-green text-white",
                    )}
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
