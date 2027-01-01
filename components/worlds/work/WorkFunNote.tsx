"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// The "gaslighting yourself through a shift" lesson pulled out of
// WorkLessons' serious takeaways list (see the comment there) -- too light
// a joke for a full directive card. Reads instead as a small manila tab
// pinned to the edge of the screen, sticking out just enough to notice;
// click it to pull the actual note out. `fixed` (not `absolute`) so it
// rides along the viewport edge down the whole Work page instead of
// scrolling away with the hero.
export function WorkFunNote() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-1/3 right-0 z-40">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close pro tip" : "Open pro tip"}
        // `right-0` on a `fixed` element already sits flush against the
        // real viewport edge (fixed ignores the hero's own padding/layout),
        // so no translate-x is needed to pin it there. The real mobile bug
        // was the button's own height: at narrow widths it was only ~50px
        // tall, not enough room to stack all 7 vertical-rl glyphs of "Pro
        // tip", so the last couple letters got clipped by the button's own
        // bounds. min-h guarantees enough room regardless of viewport.
        //
        // --manila flips from a pale tan (#f3e5ab) in light mode to a dark
        // olive (#5c5029) in dark mode (globals.css), but this button's
        // text was hardcoded to the dark-brown light-mode color -- dark
        // brown on dark olive has almost no contrast, so in dark mode (or
        // after 9pm, when the site switches automatically) the tab itself
        // was visible but the "Pro tip" text inside it basically wasn't.
        // dark:text-manila-foreground swaps in a light tan that actually
        // reads against the dark background.
        className="font-caption block min-h-28 bg-manila py-4 pr-5 pl-3 text-[11px] sm:pr-1 sm:pl-2 sm:text-[10px] tracking-widest text-[#4a3d28]/80 uppercase shadow-md transition-colors hover:text-[#4a3d28] dark:text-[#f3e5ab]/90 dark:hover:text-[#f3e5ab]"
        style={{ writingMode: "vertical-rl" }}
      >
        Pro tip
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            // Tapping anywhere on the note puts it away; the tab still works too.
            onClick={() => setOpen(false)}
            className="absolute top-0 right-full mr-2 w-60 cursor-pointer rotate-[-2deg] bg-manila p-3 text-[#241b16] shadow-lg sm:w-64 dark:text-[#f3e5ab]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- local static file, consistent with this project's existing plain-img convention */}
            <img
              src="/worlds/work/pro-tip.png"
              alt="A cartoon ghost gripping a knife, unimpressed"
              className="w-full"
            />
            <p className="font-signature mt-2 text-base italic">
              Gaslighting yourself is the way to survive long shifts.
            </p>
            <p className="mt-2 text-[11px] leading-snug text-[#241b16]/75 dark:text-[#f3e5ab]/80">
              Having worked many eight-hour shifts, I&rsquo;ve learned a strategy to make time pass quicker.
              Midway through your shift, walk out of the building, the restaurant, or even the room. Wait a
              few seconds, then walk back in, gaslighting yourself that you just arrived and only have four
              hours left to go. Sounds crazy, but I&rsquo;m telling you, it works.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
