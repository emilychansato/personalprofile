"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Adapted from an Origin UI Framer code component -- dropped the "original"
// mode entirely (it calls api.microlink.io to live-screenshot the
// destination on every hover). Tested against the real URLs this is meant
// for: LinkedIn's screenshot fails outright ("uses antibot protection,
// upgrade to a PRO plan", a paid microlink tier), so a mixed
// works-for-Instagram/broken-for-LinkedIn hover effect would read as a bug,
// not a feature. Static images only -- pass `imageSrc`, or it falls back to
// the site's own manila "photo pending" placeholder.
export function LinkPreview({
  title,
  children,
  href,
  imageSrc,
  imageAlt,
  previewWidth = 220,
  previewHeight = 140,
  className,
}: {
  /** Visible link text/content -- plain text is fine (used as the default
   * fallback image alt too), or pass `children` for richer content like an
   * icon + label pairing. */
  title: string;
  /** Overrides what actually renders inside the <a> -- `title` still
   * supplies the fallback alt text either way. */
  children?: React.ReactNode;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  previewWidth?: number;
  previewHeight?: number;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [touchReveal, setTouchReveal] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  const x = useMotionValue(0.5);
  const springX = useSpring(x, { stiffness: 120, damping: 16, mass: 0.6 });
  const translateX = useTransform(springX, [0, 1], [-30, 30]);

  const onMove = (e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))));
  };

  // Touch devices have no hover state to discover this preview exists --
  // same periodic auto-flash pattern as ArchivalFragments' Miffy/dachshund
  // buttons and DishwasherReveal's photo popup, so it still gets seen.
  useEffect(() => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    if (hoverCapable) return;

    const el = containerRef.current;
    if (!el) return;

    let revealTimeout: ReturnType<typeof setTimeout> | undefined;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;
    let flashInterval: ReturnType<typeof setInterval> | undefined;

    const flashOnce = () => {
      setTouchReveal(true);
      hideTimeout = setTimeout(() => setTouchReveal(false), 2000);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealTimeout = setTimeout(() => {
            flashOnce();
            // Was 4500ms -- popping up nearly every 4.5s read as too much
            // on a page a visitor might sit on for a while. Halved the
            // frequency (not the visible duration) per explicit feedback.
            flashInterval = setInterval(flashOnce, 9000);
          }, 1000);
        } else {
          clearTimeout(revealTimeout);
          clearTimeout(hideTimeout);
          clearInterval(flashInterval);
          setTouchReveal(false);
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

  const visible = hovered || touchReveal;

  return (
    <span
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMove}
    >
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children ?? title}
      </a>

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{
              position: "absolute",
              left: "50%",
              // Was bottom: calc(100% + 14px), opening upward over whatever
              // sat above the link -- on the Contact section that's the
              // text-composer/email-form area, so hovering a social link
              // covered the exact controls someone might be about to use.
              // Opens downward instead.
              top: "calc(100% + 14px)",
              x: translateX,
              marginLeft: -previewWidth / 2,
              width: previewWidth,
              height: previewHeight,
              zIndex: 50,
            }}
            className="pointer-events-none overflow-hidden border border-border-strong bg-manila shadow-premium-lg"
          >
            {imageSrc ? (
              // eslint-disable-next-line @next/next/no-img-element -- small decorative hover preview, not primary content
              <img src={imageSrc} alt={imageAlt ?? title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-center">
                <span className="font-caption rotate-[-6deg] border-2 border-[#4a3d28]/30 px-3 py-1.5 text-[9px] tracking-widest text-[#4a3d28]/70 uppercase">
                  Preview pending
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

export default LinkPreview;
