"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Wraps "First job at 13" so hovering it flashes a small photo card -- the
// joke payoff for "(dishwasher lol)" without needing the bracket. Same "tap
// for a surprise" touch-hint pattern ArchivalFragments already uses for
// Miffy/the dachshund wish (auto-reveal periodically since touch devices
// have no hover state at all).
//
// Pinned to the card's own top-left corner (below the die-cut "03 // WORK"
// tab, above the vertical "WORK" spine label) rather than following the
// cursor/trigger -- portals directly into the nearest <li> ancestor (the
// card itself, found via .closest("li")) so it can use plain absolute
// positioning against the card without getting clipped by the inner
// overflow-hidden text wrapper the trigger actually lives inside.
//
// No real photo exists yet (public/worlds/work/ is empty) -- this shows the
// site's own manila "photo pending" placeholder until a real one is dropped
// in at the imageSrc prop.
export function DishwasherReveal({
  children,
  imageSrc,
  imageAlt = "A very glamorous dishwashing station",
}: {
  children: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
}) {
  const [open, setOpen] = useState(false);
  const [showTouchHint, setShowTouchHint] = useState(false);
  const [cardEl, setCardEl] = useState<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setCardEl(triggerRef.current?.closest("li") ?? null);
  }, []);

  // Touch-device auto-hint: no hover state to discover this is interactive,
  // so periodically flash "tap for a surprise" while the trigger is on
  // screen, same as ArchivalFragments' Miffy/dachshund buttons.
  useEffect(() => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    if (hoverCapable) return;

    const el = triggerRef.current;
    if (!el) return;

    let revealTimeout: ReturnType<typeof setTimeout> | undefined;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;
    let flashInterval: ReturnType<typeof setInterval> | undefined;

    const flashOnce = () => {
      setShowTouchHint(true);
      hideTimeout = setTimeout(() => setShowTouchHint(false), 1800);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealTimeout = setTimeout(() => {
            flashOnce();
            flashInterval = setInterval(flashOnce, 4000);
          }, 1500);
        } else {
          clearTimeout(revealTimeout);
          clearTimeout(hideTimeout);
          clearInterval(flashInterval);
          setShowTouchHint(false);
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(revealTimeout);
      clearTimeout(hideTimeout);
      clearInterval(flashInterval);
    };
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="relative inline cursor-pointer underline decoration-dotted decoration-1 underline-offset-4"
      >
        {children}
        <span
          className={cn(
            "font-caption pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 rounded-sm bg-foreground px-2 py-1 text-[9px] whitespace-nowrap text-background shadow-lg transition-opacity duration-200",
            showTouchHint ? "opacity-100" : "opacity-0"
          )}
        >
          Tap for a surprise
        </span>
      </button>

      {cardEl &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                // Small, slightly slanted, tucked into the corner -- reads
                // as something that's just always been sitting there, not a
                // choreographed popup.
                initial={{ opacity: 0, scale: 0.85, y: -4 }}
                animate={{ opacity: 0.92, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: -4 }}
                transition={{ duration: 0.25 }}
                // Sits below the die-cut "03 // WORK" tab (which pokes
                // above the card via -top-6) and clears the vertical
                // spine's w-14/w-16 column, roughly where its rotated
                // label begins.
                className="pointer-events-none absolute top-3 left-16 z-20 w-14 rotate-[-6deg] bg-manila p-1 shadow-md sm:left-[4.5rem] sm:w-16"
              >
                {imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small decorative popup image, not primary content
                  <img src={imageSrc} alt={imageAlt} className="aspect-square w-full object-cover" />
                ) : (
                  <div className="flex aspect-square items-center justify-center bg-manila text-center">
                    <span className="font-caption rotate-[-6deg] text-[6px] tracking-widest text-[#4a3d28]/70 uppercase">
                      Pending
                    </span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          cardEl
        )}
    </>
  );
}

export default DishwasherReveal;
