import type { Ref, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { controlClass } from "./control-styles";
import { SelectMenu } from "./select-menu";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  placeholder?: string;
  ref?: Ref<HTMLSelectElement>;
}

// Native select with the site styling
export const Select = ({ options, placeholder, className, ref, ...props }: SelectProps) => {
  return (
    <SelectMenu ref={ref} className={cn(controlClass, className)} {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </SelectMenu>
  );
};
