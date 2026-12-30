import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  errorId?: string;
  hintId?: string;
}

export function TextInput({
  className,
  type = "text",
  hasError,
  errorId,
  hintId,
  ...props
}: TextInputProps) {
  const describedBy = [hintId, hasError ? errorId : undefined]
    .filter(Boolean)
    .join(" ");

  return (
    <input
      type={type}
      className={cn("form-control", className)}
      aria-invalid={hasError ? "true" : "false"}
      aria-describedby={describedBy || undefined}
      {...props}
    />
  );
}
