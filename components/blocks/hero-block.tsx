import Image from "next/image";
import Link from "@/components/ui/link";
import { Fragment } from "react";
import { HERO_PANELS } from "@/constants/hero-panels";
import { MockApp } from "@/components/product/mock-app";
import { Chip } from "@/components/ui/chip";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";
import type { HeroBlock as HeroData, HeroFloat } from "@/types/page";
import { ScoreRing } from "./score-ring";
import { Actions, RichText } from "./shared";

function Float({ f }: { f: HeroFloat }) {
  const dark = f.tone === "dark";
  const pos = { left: f.left, right: f.right, top: f.top, bottom: f.bottom };
  return (
    <div
      className={cn(
        "fx-float absolute z-[2] min-w-[220px] rounded-[20px] border px-5 py-[18px] shadow-[0_24px_50px_-24px_rgba(11,82,36,.45)]",
        dark ? "bg-green text-cream border-transparent" : "border-line bg-white",
        // Cards pinned to the middle are centred on it, or they hang out of the section
        f.top === "50%" && "-translate-y-1/2",
      )}
      style={pos}
    >
      <div className={cn(f.ring !== undefined && "flex items-center gap-4")}>
        {f.ring !== undefined && <ScoreRing value={f.ring} />}
        <div>
          {f.label && (
            <div
              className={cn(
                "text-xs font-semibold tracking-[0.08em] uppercase",
                dark ? "text-yellow" : "text-sage",
              )}
            >
              {f.label}
            </div>
          )}
          {f.value && (
            <div className={cn("mt-1.5 text-xl font-semibold", dark ? "text-white" : "text-green")}>
              {f.value}
            </div>
          )}
          {f.sub && <div className="text-muted mt-1.5 text-[13.5px]">{f.sub}</div>}
        </div>
      </div>
      {f.progress !== undefined && (
        <div className="bg-cream mt-3 h-1.5 overflow-hidden rounded-[3px]">
          <i className="bg-yellow block h-full rounded-[3px]" style={{ width: `${f.progress}%` }} />
        </div>
      )}
      {f.rows?.map((r) => (
        <div key={r.title} className="border-line mt-3 flex items-center gap-3 border-t pt-3">
          <div className="min-w-0 flex-1">
            <b className="text-green block text-sm">{r.title}</b>
            {r.sub && <span className="text-muted text-[12.5px]">{r.sub}</span>}
          </div>
          {r.score && <span className="text-sage text-sm font-semibold">{r.score}</span>}
        </div>
      ))}
    </div>
  );
}

// Page hero: breadcrumb, headline, buttons and an optional picture with floating cards
export const HeroBlock = ({ block, slug }: { block: HeroData; slug: string }) => {
  const center = block.variant === "center";
  const dark = block.dark;
  // the HR product pages hold their two columns a little longer
  const hr = slug === "hr" || slug.startsWith("hr-");
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-[120px] pb-12 min-[701px]:pt-[150px] min-[701px]:pb-16",
        // the hero with price boxes sits a little higher
        block.statCards && "pt-[118px] pb-10 min-[701px]:pt-[140px] min-[701px]:pb-10",
        dark ? "bg-green" : "bg-white",
        center && "text-center",
      )}
    >
      {!dark && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[160px] -right-[180px] size-[900px] rounded-full bg-[radial-gradient(circle,rgba(237,172,38,.2),rgba(237,172,38,0)_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-[240px] size-[720px] rounded-full bg-[radial-gradient(circle,rgba(85,131,76,.18),rgba(85,131,76,0)_65%)]"
          />
        </>
      )}
      <div
        className={cn(
          "relative mx-auto w-[min(var(--w),calc(100%-48px))]",
          !center &&
            block.image &&
            (hr
              ? "grid items-center gap-14 min-[1001px]:grid-cols-[1fr_1.08fr]"
              : "grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]"),
          !center && block.mock && "grid items-center gap-14 min-[1001px]:grid-cols-[1fr_1.08fr]",
        )}
      >
        <div>
          {block.crumbs && (
            <nav
              aria-label="Breadcrumb"
              className={cn(
                "mb-[26px] flex items-center gap-2 text-sm",
                dark ? "text-[#C9D6C3]" : "text-muted",
                center && "justify-center",
              )}
            >
              {block.crumbs.map((c, i) => (
                // one row as in the design: on a phone the names wrap, not the row
                <Fragment key={c.label}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-green">
                      {c.label}
                    </Link>
                  ) : (
                    <b className={cn("font-medium", dark ? "text-[#C9D6C3]" : "text-green")}>
                      {c.label}
                    </b>
                  )}
                </Fragment>
              ))}
            </nav>
          )}
          {block.eyebrow && (
            <p className="text-eyebrow text-sage before:bg-yellow mb-[18px] inline-flex items-center gap-2.5 font-semibold tracking-[0.14em] uppercase before:h-0.5 before:w-[22px] before:rounded-sm before:content-['']">
              {block.eyebrow}
            </p>
          )}
          <Heading
            as="h1"
            lines={[block.title]}
            accent={false}
            tone={dark ? "cream" : "green"}
            reveal="immediate"
            size="display"
            className={cn(center && "mx-auto max-w-[1000px]")}
          />
          <p
            className={cn(
              "text-lead mt-6 mb-0 max-w-[640px]",
              dark ? "text-[#C9D6C3]" : "text-[#2E3B30]",
              center && "mx-auto",
            )}
          >
            <RichText text={block.lead} />
          </p>
          <Actions actions={block.actions} center={center} />
          {block.stats && block.statCards && (
            <dl className="m-0 mt-[34px] flex flex-wrap gap-3">
              {block.stats.map((st) => (
                <div
                  key={st.label}
                  className="text-muted flex min-w-[150px] flex-[1_1_40%] flex-col gap-0.5 rounded-[18px] border border-[#EEE9D6] bg-[#F8F5E9] px-[18px] py-3.5 text-[13.5px] min-[701px]:flex-[0_1_auto]"
                >
                  <dt className="text-green text-2xl font-semibold tracking-[-0.02em]">
                    {st.value}
                  </dt>
                  <dd className="m-0">{st.label}</dd>
                </div>
              ))}
            </dl>
          )}
          {block.stats && !block.statCards && (
            <dl
              className={cn("m-0 mt-9 flex flex-wrap gap-x-10 gap-y-4", center && "justify-center")}
            >
              {block.stats.map((st) => (
                <div key={st.label} className="flex items-baseline gap-2.5">
                  <dt className="text-green text-[30px] font-semibold tracking-[-0.02em]">
                    {st.value}
                  </dt>
                  <dd className="text-muted m-0 text-sm">{st.label}</dd>
                </div>
              ))}
            </dl>
          )}
          {block.chips && (
            <div className={cn("mt-7 flex flex-wrap gap-2", center && "justify-center")}>
              {block.chips.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>
          )}
        </div>
        {block.image && !center && (
          <div className="relative min-h-[440px] lg:min-h-[520px]">
            <div
              className={cn(
                "absolute top-0 right-0 h-full overflow-hidden rounded-[32px] bg-[#cfdcc9]",
                HERO_PANELS[slug] ? "w-[70%]" : "w-[86%]",
              )}
            >
              <Image
                src={block.image}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 480px, 90vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,82,36,0)_40%,rgba(11,82,36,.6))]"
              />
            </div>
            {HERO_PANELS[slug] ? (
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-0 z-[2] w-[min(420px,92%)] -translate-y-1/2"
              >
                {/* fixed markup taken from the design, nothing from visitors reaches it */}
                <div className="ui" dangerouslySetInnerHTML={{ __html: HERO_PANELS[slug] }} />
              </div>
            ) : (
              block.floats?.map((f, i) => <Float key={i} f={f} />)
            )}
          </div>
        )}
        {block.mock && !center && (
          <div className="relative min-h-[440px] min-w-0 min-[1001px]:min-h-[520px]">
            <div
              aria-hidden="true"
              className="absolute -inset-x-10 -inset-y-[30px] -z-10 bg-[radial-gradient(closest-side,rgba(237,172,38,.22),transparent)]"
            />
            <MockApp app={block.mock} />
          </div>
        )}
        {block.strip && (
          <div className="mt-16 grid h-[220px] gap-4 md:h-[360px] md:grid-cols-[1.4fr_1fr_1fr]">
            {block.strip.map((src) => (
              <div
                key={src}
                // a phone shows the first photo only
                className="relative overflow-hidden rounded-[28px] bg-[#cfdcc9] max-md:not-first:hidden"
              >
                <Image src={src} alt="" fill sizes="480px" className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
