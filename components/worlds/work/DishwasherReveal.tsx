"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Wraps "First job at 13" so hovering it flashes a small photo card next to
// the cursor -- the joke payoff for "(dishwasher lol)" without needing the
// bracket. Same "tap for a surprise" touch-hint pattern ArchivalFragments
// already uses for Miffy/the dachshund wish (auto-reveal periodically since
// touch devices have no hover state at all).
//
// Renders the floating image via a portal to document.body instead of a
// plain absolutely-positioned child -- this trigger lives inside
// ExpandingCards' card, which clips overflow for its own expand/collapse
// animation, so anything positioned relative to the trigger itself would
// get cut off at the card's edge.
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
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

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

  const updatePosition = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: rect.left + rect.width / 2, y: rect.top });
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onMouseEnter={() => {
          updatePosition();
          setOpen(true);
        }}
        onMouseLeave={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation();
          updatePosition();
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

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                // Smaller and further above the trigger, softer shadow, no
                // caption/frame chrome -- reads as something ambient hovering
                // in the background rather than a card popping up.
                initial={{ opacity: 0, scale: 0.8, y: 6 }}
                animate={{ opacity: 0.92, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 6 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: "fixed",
                  left: pos.x,
                  top: pos.y,
                  transform: "translate(-50%, calc(-100% - 34px))",
                  zIndex: 100,
                }}
                className="pointer-events-none w-16 rotate-[-4deg] bg-manila p-1 shadow-md sm:w-20"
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
          document.body
        )}
    </>
  );
}

export default DishwasherReveal;
