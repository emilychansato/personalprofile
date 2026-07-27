"use client";

import Link, { type LinkProps } from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Same cursor-follow behavior as MagneticButton, adapted for a real Next
// <Link> (navigation, not a <button>) -- used for smaller secondary CTAs
// like "Dive deeper" or the Résumé download, where a full button treatment
// would be too heavy.
const MotionLink = motion.create(Link);

interface MagneticLinkProps extends Omit<LinkProps, "ref">, React.RefAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  className?: string;
  pull?: number;
  tabIndex?: number;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function MagneticLink({ children, className, pull = 0.25, ...props }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 18 });
  const springY = useSpring(y, { stiffness: 200, damping: 18 });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * pull);
    y.set((e.clientY - rect.top - rect.height / 2) * pull);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <MotionLink
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      className={className}
      {...props}
    >
      {children}
    </MotionLink>
  );
}
