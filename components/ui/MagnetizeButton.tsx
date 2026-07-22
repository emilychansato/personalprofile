"use client";

import { motion, useAnimation, type HTMLMotionProps } from "framer-motion";
import { Magnet } from "lucide-react";
import { useCallback, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface MagnetizeButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  particleCount?: number;
  children: React.ReactNode;
}

interface Particle {
  id: number;
  x: number;
  y: number;
}

export function MagnetizeButton({ className, particleCount = 10, children, ...props }: MagnetizeButtonProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [isAttracting, setIsAttracting] = useState(false);
  const particlesControl = useAnimation();

  // Lazy initializer: runs once at mount, outside render's purity contract —
  // the one place Math.random() is allowed here. particleCount is treated as
  // fixed per instance, same as the rest of this button's static config.
  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50,
    }))
  );

  const handleInteractionStart = useCallback(async () => {
    if (reducedMotion) return;
    setIsAttracting(true);
    await particlesControl.start({
      x: 0,
      y: 0,
      transition: { type: "spring", stiffness: 50, damping: 10 },
    });
  }, [particlesControl, reducedMotion]);

  const handleInteractionEnd = useCallback(async () => {
    if (reducedMotion) return;
    setIsAttracting(false);
    await particlesControl.start((i: number) => ({
      x: particles[i].x,
      y: particles[i].y,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    }));
  }, [particlesControl, particles, reducedMotion]);

  return (
    <motion.button
      className={cn(
        "group relative inline-flex touch-none items-center justify-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-shadow duration-300 hover:shadow-premium",
        className
      )}
      onMouseEnter={handleInteractionStart}
      onMouseLeave={handleInteractionEnd}
      onTouchStart={handleInteractionStart}
      onTouchEnd={handleInteractionEnd}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
      {...props}
    >
      {!reducedMotion &&
        particles.map((_, index) => (
          <motion.span
            key={index}
            custom={index}
            initial={{ x: particles[index].x, y: particles[index].y }}
            animate={particlesControl}
            className={cn(
              "absolute h-1 w-1 rounded-full bg-primary-foreground transition-opacity duration-300",
              isAttracting ? "opacity-70" : "opacity-25"
            )}
          />
        ))}
      <span className="relative flex items-center gap-2">
        <Magnet className={cn("h-4 w-4 transition-transform duration-300", isAttracting && "scale-110")} />
        {children}
      </span>
    </motion.button>
  );
}
