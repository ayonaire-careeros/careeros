interface LogoMarkProps {
  // "dark" is the green mark for light backgrounds; "light" is the cream mark for dark backgrounds
  variant?: "dark" | "light";
  width?: number;
  className?: string;
}

// The Cavaliers OS logo mark
export const LogoMark = ({ variant = "dark", width = 40, className }: LogoMarkProps) => {
  const crescent = variant === "dark" ? "var(--g)" : "var(--c)";
  return (
    <svg
      width={width}
      height={Math.round((width * 34) / 48)}
      viewBox="0 0 48 34"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 2.543A15 15 0 1 0 19 31.457A15 15 0 0 1 19 2.543Z" fill={crescent} />
      <circle cx="30" cy="17" r="10" fill="var(--c)" />
      <path d="M30 8.5a8.5 8.5 0 0 0 0 17a12 12 0 0 1 0-17Z" fill="var(--g)" />
      <circle cx="30" cy="17" r="12.5" fill="none" stroke="var(--y)" strokeWidth="5" />
    </svg>
  );
};
