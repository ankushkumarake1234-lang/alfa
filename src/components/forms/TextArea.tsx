import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
  errorId?: string;
  hintId?: string;
}

export function TextArea({
  className,
  rows = 5,
  hasError,
  errorId,
  hintId,
  ...props
}: TextAreaProps) {
  const describedBy = [hintId, hasError ? errorId : undefined]
    .filter(Boolean)
    .join(" ");

  return (
    <textarea
      rows={rows}
      className={cn("form-control min-h-32 resize-y", className)}
      aria-invalid={hasError ? "true" : "false"}
      aria-describedby={describedBy || undefined}
      {...props}
    />
  );
}
