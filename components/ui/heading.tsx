import { SplitReveal } from "@/components/animations/split-reveal";
import { cn } from "@/lib/utils";
import { splitWords } from "./heading.logic";

interface HeadingProps {
  as?: "h1" | "h2" | "h3";
  size?: "display" | "title";
  // One string per line
  lines: string[];
  accent?: boolean;
  tone?: "green" | "cream";
  // "scroll" plays when scrolled into view, "immediate" plays on load (hero), false renders static
  reveal?: "scroll" | "immediate" | false;
  className?: string;
}

const sizeClass = {
  display: "text-display",
  title: "text-title",
} as const;

// The site heading: tracked-tight, semibold, green
export const Heading = ({
  as: Tag = "h2",
  size = "title",
  lines,
  accent = true,
  tone = "green",
  reveal = "scroll",
  className,
}: HeadingProps) => {
  const heading = (
    <Tag
      className={cn(
        "m-0 font-semibold",
        sizeClass[size],
        tone === "green" ? "text-green" : "text-cream",
        className,
      )}
    >
      {lines.map((line, i) => (
        <span key={i} className={cn("block", accent && i > 0 && "text-yellow")}>
          {splitWords(line).map((part, j) =>
            part.type === "space" ? (
              " "
            ) : (
              <span key={j} className="w">
                <i className={part.accent ? "text-yellow" : undefined}>{part.text}</i>
              </span>
            ),
          )}
        </span>
      ))}
    </Tag>
  );
  return reveal ? <SplitReveal immediate={reveal === "immediate"}>{heading}</SplitReveal> : heading;
};
