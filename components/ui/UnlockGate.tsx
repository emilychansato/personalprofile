"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useUnlockGate } from "@/components/providers/UnlockProvider";

type LockPhase = "closed" | "spinning" | "released";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

// The discreet, standalone entry point to the archive — a small padlock
// tucked in the corner, separate from clicking a locked link directly (which
// opens the same modal instantly via useUnlockGate elsewhere). This one gets
// the full spin/pop flourish since it's the one place on the page that's
// actually a lock graphic; deliberately small so it reads as an easter egg,
// not a call to action.
export function UnlockGate() {
  const { isUnlocked, requestUnlock } = useUnlockGate();
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<LockPhase>("closed");

  if (isUnlocked) return null;

  function fire() {
    if (phase !== "closed") return;
    if (reducedMotion) {
      requestUnlock();
      return;
    }
    setPhase("spinning");
    setTimeout(() => setPhase("released"), 950);
    setTimeout(() => {
      requestUnlock();
      setPhase("closed");
    }, 1500);
  }

  return (
    <button
      type="button"
      onClick={fire}
      aria-haspopup="dialog"
      aria-label="Unlock the full archive"
      className="group fixed bottom-[142px] right-6 z-30 flex h-16 w-14 flex-col items-center justify-end opacity-80 transition-opacity hover:opacity-100 focus:opacity-100 focus:outline-none sm:bottom-[152px] sm:right-8"
    >
      <motion.svg
        viewBox="0 0 92 108"
        className="absolute left-1/2 top-0 h-[36px] w-[31px] -translate-x-1/2 drop-shadow-sm"
        animate={phase === "released" ? { y: -7, x: -3, rotate: -24 } : { y: 0, x: 0, rotate: 0 }}
        transition={{ duration: 0.55, ease: phase === "released" ? [0.22, 1.15, 0.34, 1] : EXPO_OUT }}
      >
        <path
          d="M18 108 V44 A28 28 0 0 1 74 44 V108"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth={15}
          strokeLinecap="round"
        />
        <path
          d="M22 100 V44 A24 24 0 0 1 40 21"
          fill="none"
          stroke="white"
          strokeOpacity={0.4}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </motion.svg>

      <div
        className="relative h-11 w-14 overflow-hidden rounded-[10px] shadow-[inset_0_2px_3px_rgba(255,255,255,0.3),inset_0_-7px_11px_rgba(0,0,0,0.35),0_10px_18px_-10px_rgba(0,0,0,0.45)]"
        style={{
          background:
            "linear-gradient(160deg, color-mix(in srgb, var(--accent) 100%, white 4%) 0%, var(--primary) 45%, color-mix(in srgb, var(--primary) 100%, black 12%) 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-[6px] rounded-[6px] border border-white/20" />

        <motion.div
          className="absolute bottom-1.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),inset_0_-4px_6px_rgba(0,0,0,0.3),0_2px_4px_rgba(0,0,0,0.3)]"
          style={{
            background: "radial-gradient(circle at 34% 28%, rgba(255,255,255,0.6), transparent 45%), var(--border-strong)",
          }}
          animate={phase === "spinning" || phase === "released" ? { rotate: 950 } : { rotate: 0 }}
          transition={{ duration: 1, ease: EXPO_OUT }}
        >
          <span className="absolute left-1/2 top-0.5 h-[5px] w-[1px] -translate-x-1/2 rounded-full bg-primary" />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </div>
    </button>
  );
}
