import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  errorMessage?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  errorMessage,
  children,
  className,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = errorMessage ? `${id}-error` : undefined;

  return (
    <div className={cn("flex flex-col", className)}>
      <label
        htmlFor={id}
        className="mb-1.5 text-xs font-semibold uppercase tracking-[0.11em] text-dark-heading"
      >
        {label}
        {required ? (
          <span className="ml-1 text-engineering-red" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {hint ? (
        <span id={hintId} className="mb-1.5 text-xs text-dark-body">
          {hint}
        </span>
      ) : null}

      {children}

      {errorMessage ? (
        <p
          id={errorId}
          className="mt-1.5 flex items-start gap-1.5 text-sm leading-snug text-engineering-red"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </p>
      ) : null}
    </div>
  );
}
