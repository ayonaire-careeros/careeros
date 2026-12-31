import Image from "next/image";
import { Container } from "@/components/layout/container";
import type { SupportedContent } from "@/types/home";

// Partner strip: who supports the talent network
export const SupportedBySection = ({ content }: { content: SupportedContent }) => {
  return (
    <section aria-label="Partners" className="bg-white pt-[72px] pb-2">
      <Container>
        <div
          data-notilt
          className="bg-cream grid items-center gap-10 rounded-[30px] border border-[#EEE9D6] px-6 py-10 sm:px-11 lg:grid-cols-[1fr_1.3fr] lg:gap-14"
        >
          <div>
            <p className="text-sage m-0 text-[12px] font-semibold tracking-[0.14em]">
              {content.eyebrow}
            </p>
            <h2 className="text-green m-0 mt-2 text-[clamp(26px,2.4vw,34px)] leading-[1.1] font-semibold tracking-[-0.03em]">
              {content.heading}
            </h2>
            <p className="text-muted mt-3 mb-0 text-base leading-[1.6]">{content.text}</p>
          </div>
          <ul className="m-0 grid list-none gap-3.5 p-0 sm:grid-cols-3">
            {content.partners.map((partner) => (
              <li
                key={partner.name}
                className="hover:border-green flex h-28 flex-col items-center justify-center gap-2.5 rounded-[20px] border border-[#E4DFC9] bg-white px-3 text-center transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-20px_rgba(11,82,36,.55)]"
              >
                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={140}
                    height={34}
                    className="h-[34px] w-auto max-w-[78%] object-contain"
                  />
                ) : (
                  <span className="text-[22px] font-bold tracking-[-0.02em] text-[#14213D]">
                    {partner.name}
                  </span>
                )}
                <span className="text-muted text-[12.5px]">{partner.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};
