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

  useEffect(() => {
    startRef.current = performance.now();
    let frame: number;
    let cancelled = false;
    // A plain local, not a ref -- refs persist across React StrictMode's
    // dev-only double-invoke of this effect (mount -> cleanup -> mount
    // again), but `cancelled` is a fresh closure variable per invocation.
    // With this as a ref, the first (soon-to-be-cancelled) invocation could
    // claim it before its own cleanup ran -- whenever document.readyState
    // was already "complete" at mount, hide() ran synchronously within
    // that first invocation and permanently marked hideScheduled true,
    // blocking the second (real, live) invocation from ever scheduling its
    // own hide. The doomed invocation's own timer then correctly bailed
    // out via `cancelled`, so nothing ever called setVisible(false) --
    // the screen stayed up forever. Scoping this per-invocation instead
    // keeps it in sync with `cancelled` exactly the way it needs to be.
    let hideScheduled = false;

    // The percentage readout is cosmetic only -- it must never be what
    // actually decides whether the screen hides. It used to: hiding only
    // happened via a separate effect watching `progress`, and `progress`
    // only ever changed inside this rAF loop. Mobile browsers pause (not
    // just throttle) requestAnimationFrame when a tab is backgrounded, the
    // GPU is under pressure, or the OS briefly steals focus (an app
    // switch, a share sheet, a permission prompt) -- exactly the kind of
    // thing that can happen mid-load on a phone. If rAF never ticks again
    // after that, `progress` was frozen forever and nothing downstream of
    // it could ever fire, leaving this screen stuck full-screen while the
    // real page underneath had already finished loading. Real hiding now
    // happens on its own plain setTimeout/event path below, which keeps
    // running even while rAF is paused.
    const tick = (now: number) => {
      if (cancelled) return;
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

    const hide = () => {
      if (hideScheduled) return;
      hideScheduled = true;
      const elapsed = performance.now() - startRef.current;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      setTimeout(() => {
        if (cancelled) return;
        setProgress(100);
        setTimeout(() => {
          if (cancelled) return;
          setVisible(false);
          markAppLoaded();
        }, 300);
      }, remaining);
    };

    const markLoaded = () => {
      loadedRef.current = true;
      hide();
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

    // A second, unconditional failsafe on top of the 5s one above -- that
    // one still routes through `hide()`, which is plain setTimeout-based
    // and should always fire, but this one doesn't call `hide()` at all,
    // it forces `visible` false directly. Belt and suspenders: even if
    // some future change reintroduces a dependency the hide path can
    // silently stall on, the screen is still guaranteed to clear itself.
    const hardStop = setTimeout(() => {
      if (cancelled) return;
      setVisible(false);
      markAppLoaded();
    }, 7000);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("load", markLoaded);
      clearTimeout(fallback);
      clearTimeout(hardStop);
    };
  }, []);

  // Belt and suspenders on the interaction side too: even if the overlay
  // somehow fails to visually cover the page correctly on some mobile
  // browser/viewport combination, the page underneath still shouldn't be
  // scrollable while this is showing -- that was the actual user-visible
  // symptom (loading circle full-screen, but the homepage scrollable
  // underneath it).
  useEffect(() => {
    if (!visible) return;
    // Matches the same document.body.style.overflow lock every modal on
    // this site already uses (KarateStatModal, Lightbox, HighlightModal,
    // CommandPalette) rather than locking documentElement -- keeping it
    // consistent also means it correctly stacks with any of those if one
    // happens to be open at the same time as this screen.
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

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
                  initial={{ strokeDashoffset: 2 * Math.PI * 36 }}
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
