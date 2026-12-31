import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import type { StoriesBlock as Data } from "@/types/page";

// Case studies with a picture and three headline numbers; the picture alternates sides
export const Stories = ({ block }: { block: Data }) => {
  return (
    <div className="grid gap-20 pb-20 break-words">
      {block.stories.map((s, i) => (
        <Reveal key={s.title} className="grid grid-cols-2 items-center gap-14">
          <div
            className={cn(
              "relative h-[420px] overflow-hidden rounded-[30px] bg-[#cfdcc9]",
              i % 2 === 1 && "order-2",
            )}
          >
            <Image
              src={s.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <Chip>{s.chip}</Chip>
            <h2 className="text-green mt-[18px] mb-0 text-[clamp(28px,3vw,40px)] leading-[1.1] font-semibold tracking-[-0.02em]">
              {s.title}
            </h2>
            <p className="text-lead text-muted mt-4 mb-0">{s.text}</p>
            <dl className="m-0 mt-[30px] flex flex-wrap gap-10">
              {s.stats.map((st) => (
                <div key={st.label}>
                  <dt className="text-green text-[34px] font-semibold tracking-[-0.03em]">
                    {st.value}
                  </dt>
                  <dd className="text-muted m-0 text-[13.33px] leading-[normal]">{st.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      ))}
    </div>
  );
};
