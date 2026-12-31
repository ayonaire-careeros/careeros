"use client";

import { useInView } from "@/hooks/use-in-view";
import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";
import type { VettingContent } from "@/types/home";

// Five vetting stages shown as bars that narrow to the final shortlist
export const VettingSection = ({ content }: { content: VettingContent }) => {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const last = content.stages.length - 1;
  return (
    <section
      aria-labelledby="vetting-title"
      className="bg-green text-cream py-16 min-[701px]:py-24"
    >
      <Container>
        <div
          ref={ref}
          className="grid items-center gap-12 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-[72px]"
        >
          <div>
            <span id="vetting-title" className="sr-only">
              {content.heading}
            </span>
            <Heading
              lines={[content.heading]}
              accent={false}
              tone="cream"
              className="text-section"
            />
            <p className="mt-5 mb-0 text-[18px] leading-[1.6] text-[#C9D6C3]">{content.lead}</p>
            <ul className="m-0 mt-7 grid list-none gap-3 p-0">
              {content.points.map((point) => (
                <li
                  key={point}
                  className="text-cream flex items-center gap-2.5 text-[15.5px] leading-[20px]"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-yellow flex-none"
                    aria-hidden="true"
                  >
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <ol className="m-0 grid list-none gap-2.5 p-0">
            {content.stages.map((stage, i) => {
              const isLast = i === last;
              return (
                <li
                  key={stage.num}
                  className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[300px_minmax(0,1fr)] sm:gap-x-[26px]"
                >
                  <div
                    className="bg-cream/7 relative h-[62px] overflow-hidden rounded-2xl"
                    aria-hidden="true"
                  >
                    <div
                      className={cn(
                        "absolute inset-y-0 left-0 rounded-2xl transition-[width] duration-[1300ms] ease-[cubic-bezier(.2,.8,.2,1)]",
                        isLast
                          ? "bg-[linear-gradient(90deg,#F4C451,#EDAC26)] shadow-[0_0_30px_rgba(237,172,38,.35)]"
                          : "bg-[linear-gradient(90deg,rgba(248,245,233,.26),rgba(248,245,233,.12))]",
                      )}
                      style={{
                        width: inView ? `${stage.width}%` : 0,
                        transitionDelay: `${i * 0.12}s`,
                      }}
                    />
                    <span
                      className={cn(
                        "absolute top-1/2 left-[18px] z-10 -translate-y-1/2 text-sm font-semibold",
                        isLast ? "text-green" : "text-cream",
                      )}
                    >
                      {stage.num}
                    </span>
                  </div>
                  <div>
                    <h3
                      className={cn(
                        "m-0 text-[18px] font-semibold",
                        isLast ? "text-yellow" : "text-cream",
                      )}
                    >
                      <span className="sr-only">{stage.num}. </span>
                      {stage.title}
                    </h3>
                    <p className="m-0 mt-0.5 text-[14.5px] leading-[21px] text-[#C9D6C3]">
                      {stage.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
};
