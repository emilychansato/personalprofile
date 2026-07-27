"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface SplitStaggerTextProps {
  text: string;
  className?: string;
  /** Seconds between each word's reveal. */
  stagger?: number;
  /** Seconds each word takes to rise into place. */
  duration?: number;
}

// Splits text into words and rises each one into place on its own delay,
// instead of the sitewide default of fading the whole block in as one
// unit -- used for pull-quotes and other short, high-impact lines where the
// words arriving one after another reads as considered rather than generic.
export function SplitStaggerText({ text, className, stagger = 0.035, duration = 0.6 }: SplitStaggerTextProps) {
  const words = text.split(" ");

  return (
    <span className={cn("inline", className)}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration, delay: i * stagger, ease: EXPO_OUT }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
