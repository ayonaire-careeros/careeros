import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";
import type { AfterContent } from "@/types/page";
import { Actions } from "./shared";

// Small print, a link or a button set under a section's content
export const AfterBlock = ({ after }: { after: AfterContent }) => {
  return (
    <>
      {after.note && (
        <p
          className={cn(
            "text-muted mt-[18px] mb-0 text-[13.5px] leading-[1.55]",
            after.center && "mt-[26px] text-center text-sm",
          )}
        >
          {after.note}
        </p>
      )}
      {after.links?.map((l) => (
        <p key={l.href} className={cn("mt-[18px] mb-0 text-[14.5px]", !l.start && "text-center")}>
          <Link href={l.href} className="text-green font-semibold">
            {l.label}
          </Link>
        </p>
      ))}
      {after.action && <Actions actions={[after.action]} center />}
    </>
  );
};
