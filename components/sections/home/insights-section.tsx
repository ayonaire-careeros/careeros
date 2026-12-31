import Image from "next/image";
import Link from "@/components/ui/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import type { InsightsContent } from "@/types/home";

// Insights and resources: three article cards
export const InsightsSection = ({ content }: { content: InsightsContent }) => {
  return (
    <section aria-labelledby="insights-title" className="bg-cream py-16 min-[701px]:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[700px] pt-[18px]">
            <span id="insights-title" className="sr-only">
              {content.heading}
            </span>
            <Heading lines={[content.heading]} accent={false} className="text-section" />
          </div>
          <Button href={content.cta.href} variant="outline">
            {content.cta.label}
          </Button>
        </div>
        <ul className="m-0 mt-14 grid list-none gap-5 p-0 md:grid-cols-3">
          {content.items.map((item) => (
            <li
              data-notilt
              key={item.title}
              className="group border-line relative flex flex-col overflow-hidden rounded-[28px] border bg-white transition-shadow duration-500 hover:shadow-[0_40px_70px_-40px_rgba(11,82,36,.55)]"
            >
              <div className="relative h-[240px] overflow-hidden bg-[#cfdcc9]">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 400px, 90vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.07]"
                />
              </div>
              <div className="flex flex-1 flex-col p-[26px]">
                <p className="text-sage m-0 text-xs font-semibold tracking-[0.08em]">{item.meta}</p>
                <h3 className="text-green m-0 mt-3 text-[21px] leading-[1.3] font-semibold tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="text-muted mt-3 mb-5 text-[15px] leading-[1.55]">{item.text}</p>
                <Link
                  href="/faq"
                  className="text-green focus-visible:after:ring-green mt-auto text-[15px] font-semibold outline-none after:absolute after:inset-0 focus-visible:after:ring-2"
                >
                  {item.cta}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
