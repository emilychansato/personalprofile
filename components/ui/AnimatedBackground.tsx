"use client";

import { motion } from "framer-motion";
import { useParallax } from "@/hooks/useParallax";
import { cn } from "@/lib/utils";

interface AnimatedBackgroundProps {
  variant?: "default" | "reverse";
  className?: string;
}

export function AnimatedBackground({ variant = "default", className }: AnimatedBackgroundProps) {
  const { ref: firstRef, y: firstY } = useParallax(50);
  const { ref: secondRef, y: secondY } = useParallax(80);

  return (
    <div className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)} aria-hidden>
      <motion.div
        ref={firstRef}
        style={{ y: firstY }}
        className={cn(
          "animate-blob absolute h-[26rem] w-[26rem] bg-primary/20 opacity-40 blur-[100px]",
          variant === "default" ? "-left-32 -top-24" : "-right-32 -top-24"
        )}
      />
      <motion.div
        ref={secondRef}
        style={{ y: secondY, animationDelay: "-6s" }}
        className={cn(
          "animate-blob absolute h-[22rem] w-[22rem] bg-accent/25 opacity-30 blur-[100px]",
          variant === "default" ? "-right-24 top-1/3" : "-left-24 top-1/3"
        )}
      />
    </div>
  );
}
