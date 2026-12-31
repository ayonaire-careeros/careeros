import Link from "@/components/ui/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { isExternalHref } from "@/lib/external";
import { ArrowUpRight } from "./icon";

export type ButtonVariant = "green" | "yellow" | "outline" | "white" | "ghost";

interface CommonProps {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  // Show the round arrow circle (default)
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps &
  (
    | ({ href: string } & { type?: never } & Omit<
          React.AnchorHTMLAttributes<HTMLAnchorElement>,
          "href" | "className" | "children"
        >)
    | ({ href?: undefined } & Omit<
        ButtonHTMLAttributes<HTMLButtonElement>,
        "className" | "children"
      >)
  );

const variantClass: Record<ButtonVariant, string> = {
  green: "btn-green",
  yellow: "btn-yellow",
  outline: "btn-outline",
  white: "btn-white",
  ghost: "btn-ghost",
};

// Arrow glyph colour inside the circle: the circle takes the opposite colour of the pill
const arrowColor: Record<ButtonVariant, string> = {
  green: "text-green",
  yellow: "text-yellow",
  outline: "text-white",
  white: "text-white",
  ghost: "text-green",
};

// Site button
export const Button = (props: ButtonProps) => {
  const { variant = "green", size = "md", arrow = true, className, children, ...rest } = props;
  const classes = cn(
    "btn",
    variantClass[variant],
    size === "sm" && "btn-sm",
    !arrow && "px-6",
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <span className="btn-i">
          <ArrowUpRight className={arrowColor[variant]} />
        </span>
      )}
    </>
  );

  let node: ReactNode;
  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchor } = rest as {
      href: string;
    } & React.AnchorHTMLAttributes<HTMLAnchorElement>;
    node = isExternalHref(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...anchor}>
        {content}
      </a>
    ) : (
      <Link href={href} className={classes} {...anchor}>
        {content}
      </Link>
    );
  } else {
    const { type = "button", ...button } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    node = (
      <button type={type} className={classes} {...button}>
        {content}
      </button>
    );
  }
  return node;
};
