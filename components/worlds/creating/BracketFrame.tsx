"use client";

import { motion } from "framer-motion";

// The obys.agency mark: two mirrored arcs that read as an open/close
// parenthesis, or a lens. Drawn with pathLength so it can "write itself
// in" stroke-first, then reused (undrawn, static) as a permanent framing
// device around the project reel -- same shape doing double duty as
// loader icon and site furniture, same as the original.
export function BracketFrame({
  size = 130,
  draw,
  strokeWidth = 1.4,
  className,
}: {
  size?: number;
  draw?: boolean;
  strokeWidth?: number;
  className?: string;
}) {
  const arc = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 130 130"
      fill="none"
      className={className}
      aria-hidden
    >
      <motion.path
        d="M52 8 C30 26, 20 48, 20 65 C20 82, 30 104, 52 122"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        initial={draw ? "hidden" : false}
        animate={draw ? "visible" : undefined}
        variants={arc}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.path
        d="M78 8 C100 26, 110 48, 110 65 C110 82, 100 104, 78 122"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        initial={draw ? "hidden" : false}
        animate={draw ? "visible" : undefined}
        variants={arc}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: draw ? 0.08 : 0 }}
      />
    </svg>
  );
}

export default BracketFrame;
