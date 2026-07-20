"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useTilt } from "@/hooks/useTilt";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import Lanyard from "@/components/ui/Lanyard";

// The original static "EC" panel — kept as-is and reused as the fallback for
// three cases: prefers-reduced-motion, the lanyard's assets still loading,
// and (today) card.glb not having been supplied yet at public/lanyard/card.glb.
export function IdentityCard() {
  const { ref: tiltRef, rotateX, rotateY, handlePointerMove, handlePointerLeave } = useTilt(6);

  return (
    <motion.div
      ref={tiltRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="noise shadow-premium-lg relative h-full w-full overflow-hidden border-[10px] border-surface bg-primary"
    >
      <span className="font-serif absolute -top-3 left-4 text-[7rem] leading-none text-primary-foreground/90 italic sm:text-[8rem]">
        {profile.avatarInitials}
      </span>
      <span className="absolute inset-3 border border-primary-foreground/25" aria-hidden />
    </motion.div>
  );
}

export default function HeroIdentityPanel() {
  const reducedMotion = usePrefersReducedMotion();

  // A physics-simulated lanyard is exactly the non-essential motion
  // prefers-reduced-motion exists for — skip mounting the WebGL scene
  // entirely rather than just freezing it.
  if (reducedMotion) return <IdentityCard />;

  return (
    // useGLTF/useTexture suspend while loading and throw if the request
    // fails — until card.glb is supplied at public/lanyard/card.glb, this
    // safely falls back to the static card instead of crashing the hero.
    <ErrorBoundary fallback={<IdentityCard />}>
      <Suspense fallback={<IdentityCard />}>
        {/* Camera pulled in and raised so the clip renders near the top of the
            panel and the card fills most of the frame, without touching the
            rope's own physics (changing joint distances there previously
            produced NaNs and crashed the simulation). */}
        <Lanyard
          position={[0, 1.6, 13]}
          fov={20}
          gravity={[0, -40, 0]}
          frontImage="/lanyard/profile-front.jpg"
          imageZoom={1.3}
        />
      </Suspense>
    </ErrorBoundary>
  );
}
