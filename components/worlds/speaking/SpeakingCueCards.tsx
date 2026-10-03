"use client";

import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { useState } from "react";

// Adapted from ReactBits' "Stack" component (reactbits.dev/ts-tailwind/Components/Stack)
// -- the drag-to-toss/tap-to-send-to-back interaction and fanned 3D
// perspective are ReactBits' own pattern, swapped from the `motion/react`
// package to this project's existing `framer-motion` (same API, different
// package name) and rebuilt with real cue-card content instead of stock
// photos. Matches Speaking's "Option B" object concept: the actual note
// cards a speaker holds and flips through mid-speech.
interface CueCard {
  id: number;
  text: string;
}

function CardRotate({
  children,
  onSendToBack,
  sensitivity,
}: {
  children: React.ReactNode;
  onSendToBack: () => void;
  sensitivity: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [40, -40]);
  const rotateY = useTransform(x, [-100, 100], [-40, 40]);

  function handleDragEnd(_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (Math.abs(info.offset.x) > sensitivity || Math.abs(info.offset.y) > sensitivity) {
      onSendToBack();
    } else {
      x.set(0);
      y.set(0);
    }
  }

  return (
    <motion.div
      className="absolute inset-0 cursor-grab"
      style={{ x, y, rotateX, rotateY }}
      drag
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      dragElastic={0.6}
      whileTap={{ cursor: "grabbing" }}
      onDragEnd={handleDragEnd}
    >
      {children}
    </motion.div>
  );
}

export function SpeakingCueCards({ points }: { points: string[] }) {
  const [stack, setStack] = useState<CueCard[]>(() => points.map((text, i) => ({ id: i + 1, text })));

  const sendToBack = (id: number) => {
    setStack((prev) => {
      const next = [...prev];
      const index = next.findIndex((c) => c.id === id);
      const [card] = next.splice(index, 1);
      next.unshift(card);
      return next;
    });
  };

  return (
    <div className="flex flex-col items-center">
      {/* Was a tall, tightly-stacked deck (portrait cards, ~3.5deg apart) --
          widened into a landscape panel and spread the depth offset out
          (both a real x/y translate now, not just rotation) so the cards
          underneath actually peek out from behind the top one instead of
          nearly hiding under it. */}
      <div className="relative h-32 w-48 sm:h-36 sm:w-56" style={{ perspective: 700 }}>
        {stack.map((card, index) => {
          const depth = stack.length - index - 1;
          return (
            <CardRotate key={card.id} onSendToBack={() => sendToBack(card.id)} sensitivity={80}>
              <motion.div
                className="h-full w-full cursor-pointer rounded-sm border border-[#c9b06a] bg-[#f3e5ab] p-4 shadow-[0_18px_30px_-16px_rgba(0,0,0,0.4)]"
                onClick={() => sendToBack(card.id)}
                animate={{
                  rotateZ: depth * 5,
                  x: depth * 14,
                  y: depth * 12,
                  scale: 1 - depth * 0.06,
                  transformOrigin: "15% 15%",
                }}
                initial={false}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                {/* Faint ruled lines -- the same "real note card" cue used
                    in the object-concept mockup, not just a plain rectangle. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-4 top-7"
                  style={{
                    backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 16px, #c9b06a55 16px, #c9b06a55 17px)",
                  }}
                />
                <span className="font-caption text-[8px] text-[#590d2a]">{String(card.id).padStart(2, "0")}</span>
                <p className="font-serif relative mt-1.5 text-xs leading-snug text-[#241b16] italic sm:text-sm">
                  {card.text}
                </p>
              </motion.div>
            </CardRotate>
          );
        })}
      </div>
      <p className="font-caption mt-5 text-[9px] tracking-widest text-foreground-subtle uppercase">
        Tap a card, or drag it aside
      </p>
    </div>
  );
}
