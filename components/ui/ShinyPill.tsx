"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Ported from a shadcn/magic-ui-style "shiny button" reference — a light
// sweep across the label that loops continuously (not hover-gated), driven
// by animating the custom CSS property `--x` and reading it back in a
// mask-image gradient. The reference assumes shadcn's convention of CSS
// vars holding raw HSL channels (`hsl(var(--primary))`); this project's
// tokens are plain hex strings instead, so every `hsl(var(--x)/N%)` below
// is swapped for `color-mix(in srgb, var(--x) N%, transparent)`, and
// `hsl(var(--x))` becomes just `var(--x)` — same visual result, correct
// for this codebase's actual token format.

const animationProps = {
  initial: { "--shine-x": "100%" } as Record<string, string>,
  animate: { "--shine-x": "-100%" } as Record<string, string>,
  transition: {
    repeat: Infinity,
    repeatType: "loop" as const,
    repeatDelay: 1,
    duration: 2.2,
    ease: "easeInOut" as const,
  },
};

// Native drag/animation event handlers collide with framer-motion's own
// (differently-typed) props of the same name — omit them, standard pattern
// for wrapping an HTML element in `motion.*`.
type NativeAnchorProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd"
>;

interface ShinyPillProps extends NativeAnchorProps {
  children: ReactNode;
  className?: string;
}

export function ShinyPill({ children, className, ...props }: ShinyPillProps) {
  return (
    <motion.a
      {...animationProps}
      {...props}
      className={cn(
        "font-caption relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-border-strong px-3.5 py-1.5 text-[10px] normal-case transition-shadow duration-300 hover:shadow-sm",
        className
      )}
    >
      <span
        className="relative z-[1] flex items-center gap-1.5 text-primary"
        style={{
          maskImage:
            "linear-gradient(-75deg, var(--primary) calc(var(--shine-x) + 20%), transparent calc(var(--shine-x) + 30%), var(--primary) calc(var(--shine-x) + 100%))",
          WebkitMaskImage:
            "linear-gradient(-75deg, var(--primary) calc(var(--shine-x) + 20%), transparent calc(var(--shine-x) + 30%), var(--primary) calc(var(--shine-x) + 100%))",
        }}
      >
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 z-0 block rounded-[inherit] p-px"
        style={{
          background:
            "linear-gradient(-75deg, color-mix(in srgb, var(--primary) 10%, transparent) calc(var(--shine-x) + 20%), color-mix(in srgb, var(--primary) 50%, transparent) calc(var(--shine-x) + 25%), color-mix(in srgb, var(--primary) 10%, transparent) calc(var(--shine-x) + 100%))",
          mask: "linear-gradient(rgb(0,0,0), rgb(0,0,0)) content-box, linear-gradient(rgb(0,0,0), rgb(0,0,0))",
          WebkitMask: "linear-gradient(rgb(0,0,0), rgb(0,0,0)) content-box, linear-gradient(rgb(0,0,0), rgb(0,0,0))",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
        }}
      />
    </motion.a>
  );
}
