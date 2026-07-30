"use client";

import { motion, useAnimation, type HTMLMotionProps } from "framer-motion";
import { Magnet } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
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

  // Start every particle at (0,0) so the server-rendered markup matches the
  // client's first (pre-hydration) render exactly — a lazy useState initializer
  // still runs during that first render, so Math.random() there would produce
  // a server/client mismatch. Randomize only after mount, when this effect is
  // guaranteed to run client-side, after hydration has already reconciled.
  const [particles, setParticles] = useState<Particle[]>(() =>
    Array.from({ length: particleCount }, (_, i) => ({ id: i, x: 0, y: 0 }))
  );

  useEffect(() => {
    // This can't move to render: the whole point is running Math.random()
    // only after the deterministic (0,0) placeholder above has already been
    // committed and hydrated, so server and client agree on the first paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setParticles(
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100 - 50,
        y: Math.random() * 100 - 50,
      }))
    );
    // particleCount is treated as fixed per instance, same as the rest of
    // this button's static config — intentionally not re-run if it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        // Had no mobile-specific sizing at all -- it stayed full desktop
        // size (px-7 py-3.5 text-sm) while the Hero's name/kicker/other CTAs
        // around it all got scaled down for mobile, so it ended up reading
        // noticeably bigger than everything else on the folder, including
        // the name itself.
        // 3rd shrink pass -- still read as too big next to the rest of the
        // folder's mobile text after the 2nd pass.
        "group relative inline-flex touch-none items-center justify-center gap-1 rounded-sm bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground transition-shadow duration-300 hover:shadow-premium sm:gap-2 sm:px-7 sm:py-3.5 sm:text-sm",
        className
      )}
      onMouseEnter={handleInteractionStart}
      onMouseLeave={handleInteractionEnd}
      onTouchStart={handleInteractionStart}
      onTouchEnd={handleInteractionEnd}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
      {...props}
    >
      {/* Desktop-only -- the magnetic-pull particle effect needs a hover/mouse
          gesture to attract toward, which mobile touch never fires, so these
          just sat there as a single static stray dot between "Explore" and
          "the archive" on phones. hidden sm:block removes them from the DOM
          entirely below the sm breakpoint instead of just hiding via opacity. */}
      {!reducedMotion &&
        particles.map((_, index) => (
          <motion.span
            key={index}
            custom={index}
            initial={{ x: particles[index].x, y: particles[index].y }}
            animate={particlesControl}
            className={cn(
              "absolute hidden h-1 w-1 rounded-full bg-primary-foreground transition-opacity duration-300 sm:block",
              isAttracting ? "opacity-70" : "opacity-25"
            )}
          />
        ))}
      <span className="relative flex items-center gap-1 sm:gap-2">
        <Magnet className={cn("h-2.5 w-2.5 transition-transform duration-300 sm:h-4 sm:w-4", isAttracting && "scale-110")} />
        {children}
      </span>
    </motion.button>
  );
}
