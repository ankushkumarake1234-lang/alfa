import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly SelectOption[];
  placeholder?: string;
  hasError?: boolean;
  errorId?: string;
  hintId?: string;
}

export function SelectField({
  options,
  placeholder,
  className,
  hasError,
  errorId,
  hintId,
  ...props
}: SelectFieldProps) {
  const describedBy = [hintId, hasError ? errorId : undefined]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="relative">
      <select
        className={cn("form-control appearance-none pr-10", className)}
        aria-invalid={hasError ? "true" : "false"}
        aria-describedby={describedBy || undefined}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-pure-white text-primary-text"
          >
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-secondary-text"
      />
    </div>
  );
}
