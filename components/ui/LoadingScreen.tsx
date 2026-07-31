"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { markAppLoaded } from "@/lib/appLoaded";

const MIN_DISPLAY_MS = 1100;

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const startRef = useRef(0);
  const loadedRef = useRef(false);
  const hideScheduledRef = useRef(false);

  useEffect(() => {
    startRef.current = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const ceiling = loadedRef.current ? 100 : 90;
      const target = loadedRef.current ? 100 : Math.min(ceiling, (elapsed / 2200) * 90);
      setProgress((prev) => {
        const next = prev + (target - prev) * 0.14;
        return next > 99.4 ? target : next;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const markLoaded = () => {
      loadedRef.current = true;
    };
    if (document.readyState === "complete") {
      markLoaded();
    } else {
      window.addEventListener("load", markLoaded, { once: true });
    }

    // window's "load" event waits for EVERY resource on the page -- every
    // image, every font, the WebGL chunks for the lanyard/galleries -- to
    // finish. On a slow or flaky mobile connection, one slow request can
    // hold this up well past what anyone would wait for a loading spinner,
    // and everything gated behind it (this screen's own progress reaching
    // 100%, and downstream effects like the Work page's money-rain
    // entrance, which explicitly waits for "app loaded" before firing)
    // just never happens -- reading as the page silently hanging, or an
    // entrance animation that "didn't even fire." A hard ceiling means the
    // spinner always resolves within a few seconds no matter what's still
    // loading in the background.
    const fallback = setTimeout(markLoaded, 5000);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", markLoaded);
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (progress >= 99.5 && !hideScheduledRef.current) {
      hideScheduledRef.current = true;
      const elapsed = performance.now() - startRef.current;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      const timer = setTimeout(() => {
        setVisible(false);
        markAppLoaded();
      }, remaining + 300);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  const displayValue = Math.min(100, Math.round(progress));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{
            clipPath: "circle(0% at 50% 50%)",
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-200 flex items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90">
                <circle cx="40" cy="40" r="36" fill="none" stroke="var(--border-subtle)" strokeWidth="2.5" />
                <motion.circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="url(#loading-gradient)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 36}
                  animate={{ strokeDashoffset: 2 * Math.PI * 36 * (1 - progress / 100) }}
                  transition={{ duration: 0.15, ease: "linear" }}
                />
                <defs>
                  <linearGradient id="loading-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--accent)" />
                  </linearGradient>
                </defs>
              </svg>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="font-serif text-lg italic text-foreground"
              >
                {displayValue}
              </motion.span>
            </div>

            <motion.div
              className="font-serif flex items-baseline gap-0.5 text-2xl italic text-foreground"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.045, delayChildren: 0.1 } } }}
            >
              {"Emily".split("").map((letter, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                  }}
                >
                  {letter}
                </motion.span>
              ))}
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                }}
                className="text-primary"
              >
                .
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
