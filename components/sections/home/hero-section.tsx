import Image from "next/image";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/animations/marquee";
import { HeroActions } from "./hero-actions";
import type { HeroContent } from "@/types/home";

const SHIELD =
  "M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Zm-1.2 12-3-3 1.4-1.4 1.6 1.6 4-4L16.2 9l-5.4 6Z";

// Home hero: headline, lead, two calls to action, hero photo with floating proof cards, and the
// scrolling strapline
export const HeroSection = ({ content }: { content: HeroContent }) => {
  return (
    <section
      data-hero
      aria-label="Introduction"
      className="relative overflow-clip bg-white pt-[118px] pb-10 max-[700px]:pt-[120px] max-[700px]:pb-12"
    >
      <div aria-hidden="true" className="fx-glow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-[720px] rounded-full bg-[radial-gradient(circle,rgba(237,172,38,.16),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[420px] -left-48 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(85,131,76,.16),transparent_65%)]"
      />
      <div className="relative mx-auto grid w-[min(var(--w),calc(100%-48px))] items-center gap-12 lg:min-h-[500px] lg:grid-cols-[minmax(0,1fr)_544px] lg:gap-10">
        <div className="pt-6 lg:pt-8">
          <Heading
            as="h1"
            size="display"
            lines={[content.title]}
            accent={false}
            reveal="immediate"
            className="text-hero max-w-[640px]"
          />
          <p className="mt-6 mb-0 max-w-[540px] text-[18px] leading-[1.6] text-[#2E3B30]">
            {content.lead}
          </p>
          <HeroActions className="mt-8 flex flex-wrap gap-3.5 lg:mb-8">
            <Button href={content.buttons[0].href} variant="green">
              {content.buttons[0].label}
            </Button>
            <Button href={content.buttons[1].href} variant="outline">
              {content.buttons[1].label}
            </Button>
          </HeroActions>
        </div>

        <div data-hero-visual className="relative mx-auto h-[500px] w-full max-w-[544px]">
          <div className="absolute top-0 right-0 h-full w-[min(460px,100%)] overflow-hidden rounded-[32px] bg-[#cfdcc9]">
            <Image
              src={content.image}
              alt="A smiling professional with her arms folded in a bright office"
              fill
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              // the design leaves the photo zoomed in once its entrance has played
              className="!top-[-8%] !h-[116%] [transform:scale(1.4)] object-cover"
            />
          </div>

          <div
            data-notilt
            className="fx-float fx-bob absolute top-12 left-0 z-10 flex h-[136px] w-[288px] flex-col rounded-[20px] bg-white px-[19px] pt-[18px] shadow-[0_24px_50px_-24px_rgba(11,82,36,.45)]"
          >
            <p className="text-sage m-0 text-[11px] font-semibold tracking-[0.14em]">
              {content.shortlist.eyebrow}
            </p>
            <p className="text-green m-0 mt-1.5 text-[19px] font-semibold">
              {content.shortlist.title}
            </p>
            <div className="mt-auto mb-[18px] flex items-center">
              {content.shortlist.avatars.map((src, i) => (
                <span
                  key={src}
                  className="relative size-[37px] overflow-hidden rounded-full border-2 border-white bg-[#cfdcc9]"
                  style={{ marginLeft: i === 0 ? 0 : -8 }}
                >
                  <Image src={src} alt="" fill sizes="37px" className="object-cover" />
                </span>
              ))}
              <span className="text-muted ml-3 text-[13px]">{content.shortlist.more}</span>
            </div>
          </div>

          <div
            data-notilt
            className="fx-float fx-bob fx-bob-2 bg-green absolute top-[355px] left-[30px] z-10 w-[310px] max-w-[calc(100%-30px)] rounded-[20px] px-5 py-[18px] text-white shadow-[0_24px_50px_-24px_rgba(11,82,36,.7)]"
          >
            <p className="text-yellow m-0 flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={SHIELD} />
              </svg>
              {content.approval.eyebrow}
            </p>
            <p className="m-0 mt-2 text-[15px] leading-[1.5] text-[#E6EEE9]">
              {content.approval.text}
            </p>
          </div>

          <div
            data-notilt
            className="fx-float fx-bob fx-bob-3 bg-yellow text-green absolute top-[472px] right-6 z-10 flex h-[42px] items-center rounded-[22px] px-5 text-sm font-semibold shadow-[0_18px_36px_-18px_rgba(237,172,38,.9)]"
          >
            {content.pill}
          </div>
        </div>
      </div>

      <div className="border-line relative mt-[70px] flex h-[75px] items-center border-y">
        <Marquee
          label="What Cavaliers OS does"
          duration={60}
          className="w-full"
          items={content.marquee.flatMap((line, i) => [
            <span key={`t${i}`} className="text-green text-[22px] font-normal">
              {line}
            </span>,
            <span key={`s${i}`} aria-hidden="true" className="text-yellow text-[18px]">
              ✦
            </span>,
          ])}
        />
      </div>
    </section>
  );
};
