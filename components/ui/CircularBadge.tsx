"use client";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// A small rotating circular text badge -- adapted from React Bits' CurvedLoop
// (a full-width marquee-along-a-curve) down to a compact ring size, since the
// lock icon corner has no room for a full marquee. Pure CSS rotation instead
// of the reference's drag-to-scrub JS, since this badge is decorative, not
// meant to be grabbed.
interface CircularBadgeProps {
  text: string;
  size?: number;
  className?: string;
  durationSeconds?: number;
}

export function CircularBadge({ text, size = 92, className, durationSeconds = 14 }: CircularBadgeProps) {
  const reducedMotion = usePrefersReducedMotion();
  const radius = size / 2 - 10;
  const pathId = `circular-badge-path-${text.length}-${size}`;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={cn(!reducedMotion && "animate-badge-spin", className)}
      style={{ animationDuration: `${durationSeconds}s` }}
      aria-hidden
    >
      <defs>
        <path id={pathId} d={`M ${size / 2},${size / 2} m -${radius},0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`} fill="none" />
      </defs>
      <text className="font-caption fill-current text-[8px] tracking-[0.15em] uppercase">
        <textPath href={`#${pathId}`}>{text}</textPath>
      </text>
    </svg>
  );
}
