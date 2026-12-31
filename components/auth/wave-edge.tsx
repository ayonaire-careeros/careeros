import { cn } from "@/lib/utils";

// The moving edge of the green panel, traced from the design
export const WaveEdge = ({ side }: { side: "l" | "r" }) => {
  const fill = `auth-wave-${side}`;
  return (
    <svg
      className={cn("auth-wv", side)}
      viewBox="0 0 100 800"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B5224" />
          <stop offset="1" stopColor="#0B5224" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${fill})`}
        d="M100 0 L60 0 C20 80 95 170 55 260 C15 350 90 430 50 520 C10 610 85 700 60 800 L100 800 Z"
      >
        <animate
          attributeName="d"
          dur="7s"
          repeatCount="indefinite"
          values="M100 0 L60 0 C20 80 95 170 55 260 C15 350 90 430 50 520 C10 610 85 700 60 800 L100 800 Z;M100 0 L45 0 C85 90 15 180 50 270 C85 360 20 450 60 540 C95 630 25 710 45 800 L100 800 Z;M100 0 L55 0 C30 100 80 160 40 250 C5 340 75 440 55 530 C35 620 95 690 50 800 L100 800 Z;M100 0 L60 0 C20 80 95 170 55 260 C15 350 90 430 50 520 C10 610 85 700 60 800 L100 800 Z"
          calcMode="spline"
          keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1"
        />
      </path>
      <path
        fill="#EDAC26"
        opacity=".9"
        d="M100 0 L45 0 C85 90 15 180 50 270 C85 360 20 450 60 540 C95 630 25 710 45 800 L100 800 Z"
        transform="translate(-6 0)"
      >
        <animate
          attributeName="d"
          dur="9s"
          repeatCount="indefinite"
          values="M100 0 L45 0 C85 90 15 180 50 270 C85 360 20 450 60 540 C95 630 25 710 45 800 L100 800 Z;M100 0 L55 0 C30 100 80 160 40 250 C5 340 75 440 55 530 C35 620 95 690 50 800 L100 800 Z;M100 0 L60 0 C20 80 95 170 55 260 C15 350 90 430 50 520 C10 610 85 700 60 800 L100 800 Z;M100 0 L45 0 C85 90 15 180 50 270 C85 360 20 450 60 540 C95 630 25 710 45 800 L100 800 Z"
          calcMode="spline"
          keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1"
        />
      </path>
      <path
        fill={`url(#${fill})`}
        d="M100 0 L55 0 C30 100 80 160 40 250 C5 340 75 440 55 530 C35 620 95 690 50 800 L100 800 Z"
        transform="translate(4 0)"
      >
        <animate
          attributeName="d"
          dur="7s"
          repeatCount="indefinite"
          values="M100 0 L55 0 C30 100 80 160 40 250 C5 340 75 440 55 530 C35 620 95 690 50 800 L100 800 Z;M100 0 L60 0 C20 80 95 170 55 260 C15 350 90 430 50 520 C10 610 85 700 60 800 L100 800 Z;M100 0 L45 0 C85 90 15 180 50 270 C85 360 20 450 60 540 C95 630 25 710 45 800 L100 800 Z;M100 0 L55 0 C30 100 80 160 40 250 C5 340 75 440 55 530 C35 620 95 690 50 800 L100 800 Z"
          calcMode="spline"
          keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1"
        />
      </path>
    </svg>
  );
};
