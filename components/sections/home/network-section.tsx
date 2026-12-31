import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";
import type { NetworkContent } from "@/types/home";

// Talent network: seven specialisation groups with their roles as chips
export const NetworkSection = ({ content }: { content: NetworkContent }) => {
  return (
    <section aria-labelledby="network-title" className="bg-white py-16 min-[701px]:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="min-w-0 flex-1 pt-[18px]">
            <span id="network-title" className="sr-only">
              {content.heading}
            </span>
            <Heading lines={[content.heading]} accent={false} className="text-section" />
          </div>
          <div className="flex flex-none flex-wrap gap-3 lg:flex-nowrap">
            <Button href={content.buttons[0].href} variant="green">
              {content.buttons[0].label}
            </Button>
            <Button href={content.buttons[1].href} variant="outline">
              {content.buttons[1].label}
            </Button>
          </div>
        </div>
        <ul className="m-0 mt-14 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {content.groups.map((group, i) => (
            <li
              data-notilt
              key={group.title}
              className={cn(
                "group border-line hover:border-green hover:bg-green rounded-[26px] border bg-white p-6 transition-[background-color,border-color,box-shadow] duration-500 hover:shadow-[0_24px_44px_-26px_rgba(11,82,36,.7)] sm:p-[27px]",
                i === 0 && "lg:col-span-2",
              )}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-green group-hover:text-cream m-0 text-[22px] leading-[1.27] font-semibold tracking-[-0.01em]">
                  {group.title}
                </h3>
                <span className="text-sage group-hover:text-yellow text-[13px] whitespace-nowrap">
                  {group.count}
                </span>
              </div>
              <ul className="m-0 mt-[18px] flex list-none flex-wrap gap-2 p-0">
                {group.roles.map((role) => (
                  <li
                    key={role}
                    className="text-green bg-cream group-hover:text-cream rounded-full px-3.5 py-1.5 text-[13px] leading-[19px] transition-colors group-hover:bg-white/10"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
