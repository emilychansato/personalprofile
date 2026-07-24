"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useUnlockGate } from "@/components/providers/UnlockProvider";

type LockPhase = "closed" | "spinning" | "released";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
const POP_EASE = [0.22, 1.15, 0.34, 1] as const;

const SHACKLE_CLOSED = { y: 0, x: 0, rotate: 0 };
// Offsets scaled ×1.3 alongside the icon's size bump (see UnlockGate size
// comment below) — rotate stays in degrees so it's scale-invariant.
const SHACKLE_TEASE_OPEN = { y: -9, x: -4, rotate: -24 };
const SHACKLE_RESTING_OPEN = { y: -13, x: -21, rotate: -68 };

// The discreet, standalone entry point to the archive — a small padlock
// tucked in the corner, separate from clicking a locked link directly (which
// opens the same modal instantly via useUnlockGate elsewhere). This one gets
// the full spin/pop flourish since it's the one place on the page that's
// actually a lock graphic. It stays on screen permanently: locked, it invites
// a click to unlock; unlocked, its shackle rests open, and a click re-locks
// the archive and returns to the public view.
export function UnlockGate() {
  const { isUnlocked, requestUnlock, lockGate } = useUnlockGate();
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<LockPhase>("closed");
  const [relocking, setRelocking] = useState(false);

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

  function handleClick() {
    if (isUnlocked) {
      if (relocking) return;
      setRelocking(true);
      lockGate();
      return;
    }
    fire();
  }

  const shackleAnimate = isUnlocked
    ? SHACKLE_RESTING_OPEN
    : phase === "released"
      ? SHACKLE_TEASE_OPEN
      : SHACKLE_CLOSED;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-haspopup={isUnlocked ? undefined : "dialog"}
      aria-label={isUnlocked ? "Lock the archive and return to public view" : "Unlock the full archive"}
      className="group fixed bottom-[142px] right-6 z-30 flex h-[83px] w-[73px] flex-col items-center justify-end opacity-80 transition-opacity hover:opacity-100 focus:opacity-100 focus:outline-none sm:bottom-[152px] sm:right-8"
    >
      <motion.svg
        viewBox="0 0 92 108"
        className="absolute left-1/2 top-0 h-[47px] w-[40px] -translate-x-1/2 drop-shadow-sm"
        animate={shackleAnimate}
        transition={{ duration: 0.55, ease: phase === "released" || isUnlocked ? POP_EASE : EXPO_OUT }}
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
        className="relative h-[57px] w-[73px] overflow-hidden rounded-[10px] shadow-[inset_0_2px_3px_rgba(255,255,255,0.3),inset_0_-7px_11px_rgba(0,0,0,0.35),0_10px_18px_-10px_rgba(0,0,0,0.45)]"
        style={{
          background:
            "linear-gradient(160deg, color-mix(in srgb, var(--accent) 100%, white 4%) 0%, var(--primary) 45%, color-mix(in srgb, var(--primary) 100%, black 12%) 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-[8px] rounded-[6px] border border-white/20" />

        <motion.div
          className="absolute bottom-2 left-1/2 h-[26px] w-[26px] -translate-x-1/2 rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),inset_0_-4px_6px_rgba(0,0,0,0.3),0_2px_4px_rgba(0,0,0,0.3)]"
          style={{
            background: "radial-gradient(circle at 34% 28%, rgba(255,255,255,0.6), transparent 45%), var(--border-strong)",
          }}
          animate={phase === "spinning" || phase === "released" ? { rotate: 950 } : { rotate: 0 }}
          transition={{ duration: 1, ease: EXPO_OUT }}
        >
          <span className="absolute left-1/2 top-[3px] h-[7px] w-[1px] -translate-x-1/2 rounded-full bg-primary" />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </div>
    </button>
  );
}
