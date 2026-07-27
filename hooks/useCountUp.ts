"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { onAppLoaded } from "@/lib/appLoaded";

export function useCountUp(target: number, duration = 1600) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    // These stat tiles sit above the fold on both the Work and Karate pages,
    // so `inView` (and this effect) fires the moment the page mounts -- on a
    // hard reload, that's while LoadingScreen (mounted once in the root
    // layout) is still covering the whole viewport. The count-up runs its
    // full duration and finishes hidden behind it, so by the time the
    // overlay fades out the number just looks like it "already happened"
    // instead of visibly counting up. A soft client-side navigation never
    // re-shows LoadingScreen, so the same code looks fine there. Waiting for
    // the same lib/appLoaded.ts signal the money rain already uses fixes it
    // regardless of how the page was reached.
    let frame: number;

    const start = () => {
      let startTime: number | null = null;

      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        // Linear, not eased — see the original note: an ease-out curve
        // front-loads almost all the visible counting into the first half
        // of `duration`, making it read as "done" early.
        setValue(Math.round(progress * target));
        if (progress < 1) frame = requestAnimationFrame(step);
      };

      frame = requestAnimationFrame(step);
    };

    const unsubscribe = onAppLoaded(start);

    return () => {
      cancelAnimationFrame(frame);
      unsubscribe();
    };
  }, [inView, target, duration]);

  return { ref, value };
}
