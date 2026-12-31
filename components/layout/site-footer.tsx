"use client";

import Link from "@/components/ui/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo-mark";
import {
  footerAbout,
  footerAlt,
  footerAltPages,
  footerBottom,
  footerBrand,
  footerColumns,
  footerCta,
  footerHome,
  footerWhat,
} from "@/constants/footer";
import { Container } from "./container";
import { FooterWordmark } from "./footer-wordmark";
import { NewsletterForm } from "./newsletter-form";

const rule = "border-b border-white/[0.14]";
const columnLink =
  "block py-1.5 text-sm text-[#BDBDBD] transition hover:translate-x-1 hover:text-yellow";

// Black footer: CTA, about, facts, link columns, wordmark, legal. Home leads straight into the
// about block and closes with its own brand statement.
export const SiteFooter = ({ home = false }: { home?: boolean }) => {
  const alt = footerAltPages.includes(usePathname() ?? "");
  const columns = home ? footerHome.columns : alt ? footerAlt.columns : footerColumns;
  return (
    <footer
      className={cn(
        "relative overflow-hidden bg-[#0A0A0A] pb-10 text-[#BDBDBD]",
        home && "pt-[72px]",
      )}
    >
      {!home && (
        <div className="footer-cta bg-yellow mb-6 py-[72px]">
          <Container className="flex flex-wrap items-end justify-between gap-10">
            <Heading
              lines={[footerCta.heading]}
              accent={false}
              className="text-green max-w-[700px]"
            />
            <div className="flex flex-wrap gap-3">
              {footerCta.buttons.map((b) => (
                <Button key={b.href} href={b.href} variant={b.variant === "y" ? "yellow" : "ghost"}>
                  {b.label}
                </Button>
              ))}
            </div>
          </Container>
        </div>
      )}
      <Container>
        <div
          className={`grid items-start gap-[30px] py-[50px] min-[861px]:grid-cols-2 min-[861px]:gap-20 ${rule}`}
        >
          <h2 className="m-0 text-[clamp(30px,3.2vw,44px)] leading-[1.04] font-semibold tracking-[-0.035em] text-white">
            {footerAbout.heading}
          </h2>
          <div className="flex flex-col gap-3.5 pt-1.5">
            {footerAbout.contact.map((c) => {
              const inner = (
                <>
                  <Icon name={c.icon} size={18} className="text-yellow" /> {c.label}
                </>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  className="hover:text-yellow flex items-center gap-3 text-[17px] font-medium text-white transition"
                >
                  {inner}
                </a>
              ) : (
                <span key={c.label} className="flex items-center gap-3 text-[15px] text-[#A8A8A8]">
                  {inner}
                </span>
              );
            })}
          </div>
        </div>

        <div
          className={`grid items-start gap-[30px] py-[50px] min-[861px]:grid-cols-2 min-[861px]:gap-20 ${rule}`}
        >
          <div>
            <div className="text-yellow text-[13px] font-semibold tracking-[0.12em]">
              {footerWhat.label}
            </div>
            <p className="m-0 mt-[18px] text-[17px] leading-[1.7] text-[#D6D6D6]">
              {footerWhat.body}
            </p>
          </div>
          <dl className="m-0 grid gap-x-5 gap-y-1 text-[15.5px] leading-normal min-[861px]:grid-cols-[150px_1fr] min-[861px]:gap-y-3.5">
            {(alt ? footerAlt.facts : footerWhat.facts).map((f) => (
              <div key={f.key} className="contents">
                <dt className="mt-2.5 font-semibold text-white min-[861px]:mt-0">{f.key}</dt>
                <dd className="m-0 text-[#BDBDBD]">
                  {f.links.length
                    ? f.links.map((l, i) => (
                        <span key={l.href}>
                          {i > 0 && " · "}
                          <Link
                            href={l.href}
                            className="decoration-yellow/60 hover:text-yellow text-white underline underline-offset-4 transition"
                          >
                            {l.label}
                          </Link>
                        </span>
                      ))
                    : f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-[30px] py-[60px] max-[760px]:grid-cols-2 max-[760px]:gap-[30px] min-[761px]:grid-cols-4 min-[1101px]:gap-y-[44px]">
          <div className="col-span-full max-w-[560px]">
            <Link
              href="/"
              aria-label="Cavaliers OS home"
              className="flex h-[43px] items-center gap-3 text-sm text-white"
            >
              <LogoMark variant="light" width={44} />
              <span className="text-2xl font-medium text-white">cavaliers os</span>
            </Link>
            {home ? (
              <>
                <p className="m-0 mt-[22px] text-2xl leading-tight font-semibold text-white">
                  {footerHome.statement}
                </p>
                <p className="m-0 mt-4 text-[15px] leading-[1.6]">{footerHome.text}</p>
              </>
            ) : (
              <>
                <p className="m-0 mt-[18px] max-w-[280px] text-[14.5px] leading-[1.6]">
                  {footerBrand}
                </p>
                <NewsletterForm />
              </>
            )}
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-yellow m-0 mb-4 text-[13px] font-semibold tracking-[0.12em] uppercase">
                {col.title}
              </h3>
              {col.links.map((l) => (
                <Link key={l.href + l.label} href={l.href} className={columnLink}>
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <FooterWordmark text="cavaliers os" />

        <div className="flex flex-wrap justify-between gap-5 border-t border-white/[0.14] pt-[26px] text-[13.5px]">
          <span>{footerBottom.copyright}</span>
          {home ? (
            <span>{footerHome.motto}</span>
          ) : (
            <span className="flex gap-[22px]">
              {footerBottom.legal.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-yellow transition">
                  {l.label}
                </Link>
              ))}
            </span>
          )}
        </div>
      </Container>
    </footer>
  );
};
