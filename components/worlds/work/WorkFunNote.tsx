"use client";

import { motion } from "framer-motion";

// A small, jokier aside pulled out of WorkLessons' serious takeaways list
// (see the comment there) -- styled as a real sticky note slapped onto the
// page at a slight angle rather than another directive card, since the
// content itself is much lighter than the other two lessons.
export function WorkFunNote() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: -3 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative mt-6 max-w-xs bg-manila p-4 text-[#241b16] shadow-md"
    >
      <span
        aria-hidden
        className="absolute -top-2 left-6 h-4 w-8 -rotate-6 bg-[#4a3d28]/20"
      />
      <span className="font-caption block text-[8px] tracking-widest text-[#4a3d28]/70 uppercase">
        Pro tip
      </span>
      <p className="font-signature mt-1 text-base italic">Gaslighting yourself is the way to survive long shifts.</p>
      <p className="mt-2 text-[11px] leading-snug text-[#241b16]/75">
        Having worked many eight-hour shifts, I&rsquo;ve learned a strategy to make time pass quicker. Midway
        through your shift, walk out of the building, the restaurant, or even the room. Wait a few seconds,
        then walk back in, gaslighting yourself that you just arrived and only have four hours left to go.
        Sounds crazy, but I&rsquo;m telling you, it works.
      </p>
    </motion.div>
  );
}
