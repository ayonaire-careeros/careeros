import Image from "next/image";
import { Marquee } from "@/components/animations/marquee";
import { CountUp } from "@/components/animations/count-up";
import { Container } from "@/components/layout/container";
import type { TrustedContent } from "@/types/home";

// Logo strip of client companies, then four headline figures
export const TrustedBySection = ({ content }: { content: TrustedContent }) => {
  return (
    <section aria-label="Trusted by" className="bg-white pt-14 pb-16">
      <Container>
        <div className="flex items-center gap-5">
          <p className="text-sage m-0 text-[12.5px] font-semibold tracking-[0.14em]">
            {content.label}
          </p>
          <span aria-hidden="true" className="bg-line h-px flex-1" />
        </div>
        <div className="mt-[26px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <Marquee
            label="Client companies"
            duration={38}
            className="[&_li]:gap-[18px] [&_ul]:gap-[18px]"
            items={content.logos.map((logo) => (
              <span
                key={logo.name}
                className="hover:border-yellow flex h-[84px] min-w-[190px] items-center justify-center rounded-[18px] border border-[#EEE9D6] bg-white px-[30px] whitespace-nowrap transition-[border-color,box-shadow] duration-300 hover:shadow-[0_12px_30px_-18px_rgba(237,172,38,.6)]"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={130}
                  height={34}
                  className="h-[34px] w-auto max-w-[150px] object-contain"
                />
              </span>
            ))}
          />
        </div>
        <dl className="mt-[44px] grid grid-cols-2 gap-y-8 border-y border-[#EEE9D6] py-6 lg:h-[100px] lg:grid-cols-4 lg:items-center lg:py-0">
          {content.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-2 lg:px-8 ${i > 0 ? "lg:border-l lg:border-[#EEE9D6]" : "lg:pl-0"}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="m-0">
                <CountUp
                  value={stat.value}
                  className="text-green block text-[clamp(34px,3.6vw,48px)] leading-none font-semibold tracking-[-0.03em]"
                />
                <span className="text-muted mt-2 block text-[15px]">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
};
