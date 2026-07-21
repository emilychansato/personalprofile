"use client";

import { Children, createContext, useContext, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const StackIndexContext = createContext(0);

interface ScrollStackItemProps {
  className?: string;
  children: ReactNode;
}

export function ScrollStackItem({ className, children }: ScrollStackItemProps) {
  const index = useContext(StackIndexContext);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.35", "start -0.1"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94 - index * 0.012]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.55]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, top: `${14 + index * 2.5}vh` }}
      className={cn("sticky w-full origin-top overflow-hidden border border-border-subtle bg-surface p-10 sm:p-14", className)}
    >
      {children}
    </motion.div>
  );
}

interface ScrollStackProps {
  className?: string;
  children: ReactNode;
  /** Vertical space (px) left between each card's sticky point and the next
   * card's start, so the current card has room to visibly pin before the
   * next one slides over it. */
  itemGap?: number;
}

// A tactile, physical stack of cards revealed on scroll, each pinning in
// place as the next slides over it. Ported from ReactBits' ScrollStack, but
// reimplemented on plain `position: sticky` + this project's own
// useScroll/useTransform idiom (the same one SpeakingStory's ParallaxImage
// uses) instead of the upstream version's Lenis dependency — this site has
// no other JS smooth-scroll library, and adding one just for this section
// would fight the plain CSS `scroll-behavior: smooth` already set globally.
export function ScrollStack({ className, children, itemGap = 420 }: ScrollStackProps) {
  const items = Children.toArray(children);

  return (
    <div className={cn("relative", className)}>
      {items.map((child, index) => (
        <div key={index} style={{ marginBottom: index < items.length - 1 ? itemGap : 0 }}>
          <StackIndexContext.Provider value={index}>{child}</StackIndexContext.Provider>
        </div>
      ))}
    </div>
  );
}

export default ScrollStack;
