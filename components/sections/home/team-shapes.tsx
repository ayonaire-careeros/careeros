import { cn } from "@/lib/utils";

const STAR =
  "M12 0l2.1 8.2L20.5 3.5l-4.7 6.4 8.2 2.1-8.2 2.1 4.7 6.4-6.4-4.7L12 24l-2.1-8.2-6.4 4.7 4.7-6.4L0 12l8.2-2.1L3.5 3.5l6.4 4.7z";
const FLOWER =
  "M50 2c7 0 10 8 16 10s14-2 18 4 0 13 2 19 10 9 10 15-8 9-10 15 2 13-2 19-12 2-18 4-9 10-16 10-10-8-16-10-14 2-18-4 0-13-2-19-10-9-10-15 8-9 10-15-2-13 2-19 12-2 18-4 9-10 16-10z";

const MOTION = "absolute transition-all duration-[800ms] ease-[cubic-bezier(.65,0,.35,1)]";

export interface ShapeColors {
  ring: string;
  star: string;
  flower: string;
}

// Ring, star and flower around a team portrait. They move and turn when the card opens.
export const TeamShapes = ({ colors, open }: { colors: ShapeColors; open: boolean }) => (
  <span aria-hidden="true">
    <svg
      viewBox="0 0 100 100"
      className={cn(
        MOTION,
        "z-[1] opacity-90",
        colors.ring,
        open
          ? "bottom-[16%] left-[46%] -ml-[60px] size-[170px] rotate-30"
          : "bottom-[28%] left-1/2 -ml-[110px] size-[150px]",
      )}
    >
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="16" />
    </svg>
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn(
        MOTION,
        "z-[3]",
        colors.star,
        open ? "top-[56%] left-11 size-11 rotate-90" : "top-[44%] left-4 size-[34px]",
      )}
    >
      <path d={STAR} />
    </svg>
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      className={cn(
        MOTION,
        "z-[3]",
        colors.flower,
        open ? "bottom-[30px] left-10 size-[90px] rotate-40" : "-bottom-3.5 -left-3.5 size-[70px]",
      )}
    >
      <path d={FLOWER} />
    </svg>
  </span>
);
