import { cn } from "@/lib/utils";

interface CompanyLogoProps {
  name: string;
  colors: [string, string];
  size?: "sm" | "lg";
}

// Two-letter tile in the company's colours
export const CompanyLogo = ({ name, colors, size }: CompanyLogoProps) => {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span
      className={cn("jb-lg", size)}
      style={{ background: `linear-gradient(135deg,${colors[0]},${colors[1]})` }}
    >
      {initials}
    </span>
  );
};
