import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface CheckboxFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: ReactNode;
  className?: string;
}

export function CheckboxField({
  id,
  label,
  className,
  ...props
}: CheckboxFieldProps) {
  return (
    <div className={cn("flex min-h-12 items-start gap-3", className)}>
      <input
        id={id}
        type="checkbox"
        className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded-[2px] border border-metallic-silver/45 bg-navy-elevated accent-industrial-red"
        {...props}
      />
      <label
        htmlFor={id}
        className="cursor-pointer text-sm leading-relaxed text-metallic-silver"
      >
        {label}
      </label>
    </div>
  );
}
