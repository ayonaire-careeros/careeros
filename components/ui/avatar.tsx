import Image from "next/image";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";

interface AvatarProps {
  name: string;
  src?: string;
  size?: number;
  className?: string;
  // flat background in place of the green gradient
  colour?: string;
}

// Round avatar: photo when available, otherwise the person's initials on green
export const Avatar = ({ name, src, size = 40, className, colour }: AvatarProps) => {
  return (
    <span
      className={cn(
        "text-cream relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-linear-135 from-[#0B5224] to-[#55834C] font-semibold",
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.33,
        ...(colour && { background: colour }),
      }}
      title={name}
    >
      {src ? (
        <Image src={src} alt={name} fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <span aria-label={name}>{initials(name)}</span>
      )}
    </span>
  );
};
