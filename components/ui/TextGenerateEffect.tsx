"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// Adapted from Aceternity's Text Generate Effect -- each word fades in from
// low opacity one at a time (no blur, no vertical motion, unlike BlurText),
// meant specifically for longer body paragraphs where a heavier per-word
// treatment (stagger-rise, blur) would take too long to resolve.
interface TextGenerateEffectProps {
  text: string;
  className?: string;
  duration?: number;
  staggerDelay?: number;
}

export function TextGenerateEffect({ text, className, duration = 0.5, staggerDelay = 0.045 }: TextGenerateEffectProps) {
  const reducedMotion = usePrefersReducedMotion();
  const words = text.split(" ");

  if (reducedMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, color: "var(--foreground-subtle)" }}
          whileInView={{ opacity: 1, color: "var(--foreground-muted)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration, delay: i * staggerDelay }}
          className="mr-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
