import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { ShapeIcon } from "@/components/ui/icon";
import { pageIconShapes } from "@/constants/page-icons";
import { cn } from "@/lib/utils";
import type { Action, BlockHeader, Tone } from "@/types/page";

// Page icon by key
export const PageIcon = ({
  name,
  size = 26,
  className,
  strokeWidth,
}: {
  name?: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) => {
  const shapes = name ? pageIconShapes[name] : undefined;
  if (!shapes) return null;
  return <ShapeIcon shapes={shapes} size={size} className={className} strokeWidth={strokeWidth} />;
};

// Bold markers (**text**) in body copy
export const RichText = ({ text }: { text: string }) => {
  return (
    <>
      {text.split("**").map((chunk, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold">
            {chunk}
          </strong>
        ) : (
          chunk
        ),
      )}
    </>
  );
};

export const sectionClass: Record<Tone, string> = {
  white: "bg-white",
  cream: "bg-cream",
  green: "bg-green text-cream",
};

// Row of buttons
export const Actions = ({
  actions,
  center,
  className,
}: {
  actions: Action[];
  center?: boolean;
  className?: string;
}) => {
  if (!actions.length) return null;
  return (
    <div className={cn("mt-[34px] flex flex-wrap gap-3", center && "justify-center", className)}>
      {actions.map((a) => (
        <Button key={a.label + a.href} href={a.href} variant={a.variant}>
          {a.label}
        </Button>
      ))}
    </div>
  );
};

// Eyebrow, title, lead and buttons that open most sections
export const BlockHead = ({
  header,
  tone,
  as = "h2",
  className,
  withActions = false,
  stacked = false,
}: {
  header: BlockHeader;
  tone: Tone;
  as?: "h1" | "h2";
  className?: string;
  withActions?: boolean;
  // keep the intro under the heading
  stacked?: boolean;
}) => {
  const center = header.align === "center";
  const dark = tone === "green";
  // as in the design, a left-aligned heading sits beside its intro when both fit
  const row = !stacked && !center && !!header.title && !!header.lead?.length;
  if (!header.title && !header.eyebrow && !header.lead) return null;
  return (
    <div
      style={
        header.titleWidth ? ({ "--title-w": `${header.titleWidth}px` } as CSSProperties) : undefined
      }
      className={cn(
        center && "text-center",
        row && "flex flex-wrap items-end justify-between gap-10",
        className,
        // phones use a tighter gap under a section heading
        !center && /\bmb-1[24]\b/.test(className ?? "") && "max-[700px]:mb-10",
      )}
    >
      {/* one column of the row: the label stays with its heading */}
      <div>
        {header.eyebrow && (
          <Eyebrow
            className={cn(as === "h2" && "flex", center && "justify-center", dark && "text-yellow")}
          >
            {header.eyebrow}
          </Eyebrow>
        )}
        {header.title && (
          <Heading
            as={as}
            lines={[header.title]}
            accent={false}
            tone={dark ? "cream" : "green"}
            className={cn(
              "text-title",
              center ? "mx-auto max-w-[var(--title-w,860px)]" : "max-w-[var(--title-w,720px)]",
            )}
          />
        )}
      </div>
      {header.lead?.map((l, i) => (
        <p
          key={i}
          style={header.leadWidth ? { maxWidth: header.leadWidth } : undefined}
          className={cn(
            "text-lead mb-0",
            row ? "mt-0 max-w-[460px]" : "mt-[18px] max-w-[640px]",
            dark ? "text-[#C9D6C3]" : "text-muted",
            center && "mx-auto",
          )}
        >
          <RichText text={l} />
        </p>
      ))}
      {withActions && header.actions && <Actions actions={header.actions} center={center} />}
    </div>
  );
};
