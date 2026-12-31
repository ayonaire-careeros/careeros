import Image from "next/image";
import Link from "@/components/ui/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import {
  employersMenu,
  homeEmployersMenu,
  homeProfessionalsMenu,
  homeSolutionsMenu,
  professionalsMenu,
  resourcesMenu,
  solutionsMenu,
  type MegaItem,
  type MegaPromo,
} from "@/constants/navigation";

const linkClass =
  "block text-sm leading-[1.35] text-[#2E3B30] transition hover:translate-x-1 hover:text-green";

function IconTile({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        "bg-cream text-green group-hover:bg-green group-hover:text-yellow flex size-10 flex-none items-center justify-center rounded-xl transition-colors",
        className,
      )}
    >
      <Icon name={name} />
    </span>
  );
}

interface MegaProps {
  isCurrent: (href: string) => boolean;
  // Home page wording
  home?: boolean;
}

function PanelHeading({ text }: { text: string }) {
  return <div className="text-muted col-span-full mb-1.5 px-[15px] text-[13px]">{text}</div>;
}

export const SolutionsMega = ({ isCurrent, home }: MegaProps) => {
  const { columns, footer } = home ? homeSolutionsMenu : solutionsMenu;
  return (
    <>
      <div className="mega-in grid grid-cols-6 gap-1.5">
        {columns.map((col) => (
          <div
            key={col.title}
            className="group hover:bg-cream rounded-[20px] px-4 py-5 transition-colors"
          >
            <IconTile name={col.icon} />
            <div className="text-green mt-3.5 text-[17px] font-semibold">
              {col.href ? <Link href={col.href}>{col.title}</Link> : col.title}
            </div>
            <p className="text-muted m-0 mt-1 min-h-[34px] text-[12.5px] leading-[1.4]">
              {col.description}
            </p>
            <hr className="bg-line my-3.5 mb-1 h-px border-0" />
            {col.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className={cn(
                  linkClass,
                  "mt-[11px]",
                  isCurrent(l.href) && "text-green font-semibold",
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="bg-green text-cream mt-3 flex items-center gap-4 rounded-[18px] px-5 py-4 text-[15px] font-semibold">
        {footer.text}
        <span className="text-sm font-normal text-[#C9D6C3]">{footer.sub}</span>
        <Link href={footer.cta.href} className="text-yellow ml-auto flex items-center gap-2">
          {footer.cta.label} <ArrowUpRight />
        </Link>
      </div>
    </>
  );
};

function Promo({ promo }: { promo: MegaPromo }) {
  return (
    <div className="bg-green text-cream w-80 flex-none overflow-hidden rounded-[22px] max-[1180px]:w-64">
      <div className="relative h-[200px]">
        <Image src={promo.image} alt="" fill sizes="320px" className="object-cover" />
      </div>
      <div className="p-[22px]">
        <div className="text-yellow text-xs font-semibold tracking-[0.1em]">{promo.eyebrow}</div>
        <b className="mt-2 mb-4 block text-[21px] leading-[1.25]">{promo.title}</b>
        <Button href={promo.cta.href} variant="yellow" size="sm">
          {promo.cta.label}
        </Button>
      </div>
    </div>
  );
}

function ItemLink({ item, current }: { item: MegaItem; current: boolean }) {
  return (
    <Link
      href={item.href}
      aria-current={current ? "page" : undefined}
      className="group hover:bg-cream flex gap-3.5 rounded-[18px] p-[15px] transition-colors"
    >
      <IconTile name={item.icon} className="group-hover:bg-cream group-hover:text-green" />
      <span>
        <b
          className={cn(
            "text-green block text-base font-semibold",
            current && "decoration-yellow underline underline-offset-4",
          )}
        >
          {item.title}
        </b>
        {item.description && (
          <small className="text-muted mt-[3px] block text-[13.5px] leading-[1.4]">
            {item.description}
          </small>
        )}
      </span>
    </Link>
  );
}

export const EmployersMega = ({ isCurrent, home }: MegaProps) => {
  const menu = home ? homeEmployersMenu : employersMenu;
  return (
    <div className="mega-in flex gap-[18px]">
      <div className="grid flex-1 grid-cols-2 content-start p-1.5">
        {home && <PanelHeading text={homeEmployersMenu.heading} />}
        {menu.items.map((it) => (
          <ItemLink key={it.href} item={it} current={isCurrent(it.href)} />
        ))}
      </div>
      <Promo promo={menu.promo} />
    </div>
  );
};

export const ProfessionalsMega = ({ isCurrent, home }: MegaProps) => {
  const menu = home ? homeProfessionalsMenu : professionalsMenu;
  return (
    <div className="mega-in flex gap-[18px]">
      <div className="grid flex-1 grid-cols-4 gap-4 p-3.5">
        {home && <PanelHeading text={homeProfessionalsMenu.heading} />}
        {menu.groups.map((g) => (
          <div key={g.title} className="group">
            <div className="text-green mb-3 flex items-center gap-2.5 text-[15px] font-semibold">
              <IconTile name={g.icon} className="size-9" />
              {g.title}
            </div>
            {g.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className={cn(
                  linkClass,
                  "mt-2.5 text-[13.5px]",
                  isCurrent(l.href) && "text-green font-semibold",
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <Promo promo={menu.promo} />
    </div>
  );
};

export const ResourcesMega = ({ isCurrent }: MegaProps) => {
  return (
    <div className="mega-in grid grid-cols-4 p-1.5">
      {resourcesMenu.items.map((it) => (
        <ItemLink key={it.href} item={it} current={isCurrent(it.href)} />
      ))}
    </div>
  );
};
