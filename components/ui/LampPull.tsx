"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/theme/ThemeProvider";

// A hanging bulb that works like a pull cord: tug it (or tap it) to switch
// between light and dark. Lit in light mode, off in dark. The look is driven
// by the `dark:` class, not React state, so it is right on the first paint.
const PULL = 24; // px the cord has to be tugged to count

export function LampPull() {
  const { toggleTheme } = useTheme();
  const dragged = useRef(false);

  return (
    // Clips the spare cord above, so a tug never shows where it ends.
    <div className="pointer-events-none absolute top-16 right-2 z-40 h-56 w-16 overflow-hidden sm:right-6 lg:top-0 lg:w-[72px]">
      <motion.button
        type="button"
        aria-label="Pull to switch between light and dark"
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        dragTransition={{ bounceStiffness: 500, bounceDamping: 14 }}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDragEnd={(_, info) => {
          if (info.offset.y > PULL) toggleTheme();
          // The click that follows a drag must not toggle a second time.
          window.setTimeout(() => (dragged.current = false), 0);
        }}
        onClick={() => {
          if (!dragged.current) toggleTheme();
        }}
        whileTap={{ y: 10 }}
        className="pointer-events-auto relative block w-full cursor-grab touch-none text-foreground active:cursor-grabbing"
      >
        <span aria-hidden className="absolute bottom-full left-1/2 h-40 w-px -translate-x-1/2 bg-current" />
        <span aria-hidden className="mx-auto block h-6 w-px bg-current lg:h-10" />
        <svg
          viewBox="0 0 80 96"
          aria-hidden
          className="block w-full overflow-visible"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* The colour sits slightly off the outline, like a hand-drawn print. */}
          <path
            d="M32 20C32 32 18 40 18 55a19 19 0 0 0 38 0C56 40 44 32 44 20Z"
            stroke="none"
            className="fill-[#ffd400] transition-opacity duration-300 dark:opacity-0"
          />
          <path d="M34 20C34 33 20 41 20 56a20 20 0 0 0 40 0C60 41 46 33 46 20" />
          <path d="M37 21v28c0 7-9 8-9 2s8-5 12-1c4-4 12-5 12 1s-9 5-9-2V21" strokeWidth="1.5" />
          <path d="M53 61c-1 4-4 7-7 8" />
          <path d="M36 4V1h8v3" />
          <path d="M29 20V11c0-4 5-7 11-7s11 3 11 7v9c-6 2-16 2-22 0Z" fill="#8a8a8a" />
          <path d="M29 12c6 2 16 2 22 0M29 16c6 2 16 2 22 0" strokeWidth="1.5" />
          <path
            d="M12 43l-7-4M10 56H2M12 69l-7 4M24 80l-4 7M40 83v8M56 80l4 7M68 69l7 4M70 56h8M68 43l7-4"
            className="transition-opacity duration-300 dark:opacity-0"
          />
        </svg>
      </motion.button>
    </div>
  );
}
