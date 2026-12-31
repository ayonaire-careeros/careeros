import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";

interface SectionHeadProps {
  title: string;
  lead?: string;
  tone?: "green" | "cream";
  align?: "split" | "center" | "left";
  // Right-hand content in the split layout (buttons, counters)
  aside?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  // Max width of the heading block in px
  titleWidth?: number;
  leadWidth?: number;
  // A few intros in the design are set a size smaller
  leadSize?: "md" | "lg";
}

const TITLE_SIZE = "text-section";

// Section heading block used across the home page: big green title with a muted lead beside or
// under it
export const SectionHead = ({
  title,
  lead,
  tone = "green",
  align = "split",
  aside,
  as = "h2",
  className,
  titleWidth,
  leadWidth,
  leadSize = "lg",
}: SectionHeadProps) => {
  const heading = (
    <div className="pt-[18px]" style={titleWidth ? { maxWidth: titleWidth } : undefined}>
      <Heading as={as} lines={[title]} accent={false} tone={tone} className={TITLE_SIZE} />
    </div>
  );
  const leadNode = lead ? (
    <p
      className={cn(
        "m-0",
        leadSize === "lg" ? "text-[18px]" : "text-[17px]",
        "leading-[1.6]",
        tone === "green" ? "text-muted" : "text-[#C9D6C3]",
        align === "center" && "mx-auto",
      )}
      style={leadWidth ? { maxWidth: leadWidth } : undefined}
    >
      {lead}
    </p>
  ) : null;

  if (align === "center") {
    return (
      <div className={cn("flex flex-col items-center gap-5 text-center", className)}>
        {heading}
        {leadNode}
        {aside}
      </div>
    );
  }
  if (align === "left") {
    return (
      <div className={cn("flex flex-col gap-5", className)}>
        {heading}
        {leadNode}
        {aside}
      </div>
    );
  }
  return (
    <div
      className={cn(
        "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className,
      )}
    >
      {heading}
      {leadNode || aside ? (
        <div className="flex flex-col gap-6 lg:items-start">
          {leadNode}
          {aside}
        </div>
      ) : null}
    </div>
  );
};
