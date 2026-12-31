import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  // shown after the label in plain grey
  optional?: boolean;
  className?: string;
  // A single input, select or textarea
  children: ReactElement<{ id?: string; "aria-invalid"?: boolean; "aria-describedby"?: string }>;
}

// Label, hint and error message around one control, with the accessibility attributes handled once
export const Field = ({ label, hint, error, optional, className, children }: FieldProps) => {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;
  const control = isValidElement(children)
    ? cloneElement(children, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })
    : (children as ReactNode);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-green text-sm font-semibold">
        {label}
        {optional && <span className="text-muted font-normal"> (optional)</span>}
      </label>
      {control}
      {hint && !error && (
        <p id={hintId} className="text-muted m-0 text-[13px]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="m-0 text-[13px] font-medium text-[#B3261E]">
          {error}
        </p>
      )}
    </div>
  );
};
