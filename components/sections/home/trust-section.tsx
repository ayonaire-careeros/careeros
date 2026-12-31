import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Glyph } from "@/components/ui/glyph";
import { Heading } from "@/components/ui/heading";
import type { GlyphName } from "@/constants/glyphs";
import { cn } from "@/lib/utils";
import type { TrustContent } from "@/types/home";

const GLYPHS: GlyphName[] = [
  "shortlist",
  "file",
  "userCheck",
  "globe",
  "lock",
  "sparkle",
  "clipboard",
];

// Trust, safety and compliance: seven principles on a dark green band (three above, four below)
export const TrustSection = ({ content }: { content: TrustContent }) => {
  return (
    <section aria-labelledby="trust-title" className="bg-green text-cream py-16 min-[701px]:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[700px] pt-[18px]">
            <span id="trust-title" className="sr-only">
              {content.heading}
            </span>
            <Heading
              lines={[content.heading]}
              accent={false}
              tone="cream"
              className="text-section"
            />
          </div>
          <Button href={content.cta.href} variant="yellow">
            {content.cta.label}
          </Button>
        </div>
        <ul className="m-0 mt-12 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-12">
          {content.items.map((item, i) => (
            <li
              data-notilt
              key={item.num}
              className={cn(
                "group hover:border-yellow border-cream/16 rounded-[26px] border bg-white/6 p-6 hover:bg-white/10 hover:shadow-[0_40px_70px_-40px_rgba(11,82,36,.55)] sm:p-[29px]",
                i < 3 ? "lg:col-span-4" : "lg:col-span-3",
              )}
            >
              <div className="flex items-start justify-between">
                <span className="bg-yellow/14 text-yellow group-hover:bg-yellow group-hover:text-green flex size-12 items-center justify-center rounded-2xl transition duration-500 group-hover:-rotate-[6deg]">
                  <Glyph name={GLYPHS[i]} />
                </span>
                <span className="text-[13px] text-[#B7C9B2]">{item.num}</span>
              </div>
              <h3 className="m-0 mt-5 text-[20px] leading-[1.3] font-semibold">{item.title}</h3>
              <p className="m-0 mt-2.5 text-[15px] leading-[1.55] text-[#C9D6C3]">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
