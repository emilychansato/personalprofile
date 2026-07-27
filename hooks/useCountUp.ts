"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export function useCountUp(target: number, duration = 1600) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    // On a hard page load (reload, or a full navigation like the unlock
    // gate's relock), the main thread is still busy with hydration/asset
    // parsing right when this effect fires -- requestAnimationFrame still
    // reports the correct elapsed time, but far fewer frames actually get
    // to render during that busy stretch, so the count visibly jumps in a
    // couple of big leaps instead of ticking up smoothly (it isn't actually
    // faster, it's just choppier). A soft client-side navigation doesn't
    // have that initial-load contention, so the same code looks smooth
    // there. Waiting for an idle moment before starting sidesteps the
    // difference entirely, regardless of how the page was reached.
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

    // requestIdleCallback isn't in Safari; a short timeout still gets past
    // the initial paint's busiest stretch.
    const idleHandle: number | ReturnType<typeof setTimeout> =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(start, { timeout: 200 })
        : setTimeout(start, 50);

    return () => {
      cancelAnimationFrame(frame);
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle as number);
      } else {
        clearTimeout(idleHandle as ReturnType<typeof setTimeout>);
      }
    };
  }, [inView, target, duration]);

  return { ref, value };
}
