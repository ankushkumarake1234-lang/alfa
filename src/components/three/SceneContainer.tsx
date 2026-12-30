"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export interface SceneContainerProps {
  children?: ReactNode;
  fallback: ReactNode;
  label: string;
  className?: string;
}

/**
 * Phase 1 client-only container stub for React Three Fiber scenes.
 * In Phase 2 this mounts <Canvas> dynamically with ErrorBoundary, WebGL fallback,
 * and automatic static fallback when prefers-reduced-motion is enabled.
 */
export function SceneContainer({
  children,
  fallback,
  label,
  className,
}: SceneContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative w-full overflow-hidden border border-metallic-silver/20 bg-navy-elevated",
        className,
      )}
    >
      {prefersReducedMotion || !children ? fallback : children}
    </div>
  );
}
