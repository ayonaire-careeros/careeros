import type { Ref, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { controlClass } from "./control-styles";

export const Textarea = ({
  className,
  ref,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { ref?: Ref<HTMLTextAreaElement> }) => {
  return (
    <textarea
      ref={ref}
      className={cn(controlClass, "h-[120px] resize-y py-3.5", className)}
      {...props}
    />
  );
};
