"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

// Mobile-only timing tweak -- a thumb-flung scroll routinely moves the
// viewport faster than the desktop-tuned duration + "-80px" trigger margin
// can resolve, leaving sections fully rendered but invisible for a beat
// mid-scroll. Shorter duration, smaller y-offset, and a margin that fires
// while the section is still further off-screen fixes that without
// touching the desktop timing at all. Defaults to the desktop values (no
// layout shift on first paint) and only switches after mount, same pattern
// as this codebase's other hover/viewport feature-detection hooks.
function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    // One-time client-only feature detection (window unavailable server-side) --
    // same pattern as MomentsPreviewCard's hover-capability check.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isMobile;
}

export function Reveal({ children, className, delay = 0, y = 28, once = true }: RevealProps) {
  const isMobile = useIsMobileViewport();
  const mobileY = Math.min(y, 8);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: isMobile ? mobileY : y }}
      whileInView={{ opacity: 1, y: 0 }}
      // Positive bottom margin (not negative like desktop's "-80px") --
      // this GROWS the trigger area so the reveal fires while the section
      // is still approaching from below the fold, giving the shorter
      // animation time to finish before a fast flick scrolls past it.
      viewport={{ once, margin: isMobile ? "0px 0px 20% 0px" : "-80px" }}
      transition={{ duration: isMobile ? 0.4 : 0.7, delay: isMobile ? Math.min(delay, 0.15) : delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  once?: boolean;
}

export function StaggerGroup({ children, className, stagger = 0.08, once = true }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}
