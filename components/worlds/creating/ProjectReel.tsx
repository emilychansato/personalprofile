"use client";

import { useEffect, useRef, useState } from "react";
import { BracketFrame } from "@/components/worlds/creating/BracketFrame";
import { cn } from "@/lib/utils";

// The permanent fixture obys.agency's loader icon turns into once the
// page resolves: a vertical auto-scrolling reel of project thumbnails
// sitting inside the same bracket/lens shape, with the currently-centered
// project's name and index printed beside it. On the real site this reel
// has ~18 projects and scrolls slowly forever; with only 3 real projects
// here the loop is short, so it's intentionally slower per-item so it
// doesn't feel frantic.
const ITEMS = [
  { id: "firstday", label: "FirstDay", index: "01", src: "/worlds/creating/firstday-cover.jpg" },
  { id: "mind-over-media", label: "Mind Over Media", index: "02", src: "/worlds/creating/momcover-plain.jpg" },
  { id: "karate-os", label: "Karate OS", index: "03", src: "/worlds/creating/karateos-cover.jpg" },
] as const;

const ITEM_HEIGHT = 96;
const SECONDS_PER_ITEM = 3.4;

export function ProjectReel({ className }: { className?: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % ITEMS.length);
    }, SECONDS_PER_ITEM * 1000);
    return () => clearInterval(id);
  }, []);

  // Looped list (items repeated) so the CSS marquee can scroll continuously
  // without a visible seam/reset.
  const looped = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className={cn("flex items-center justify-center gap-5", className)}>
      <BracketFrame size={40} strokeWidth={1.2} className="text-primary/70" />

      <div
        className="relative overflow-hidden"
        style={{ width: ITEM_HEIGHT, height: ITEM_HEIGHT }}
      >
        <div
          className="reel-track absolute inset-x-0 top-0 flex flex-col"
          style={{ animationDuration: `${SECONDS_PER_ITEM * ITEMS.length}s` }}
        >
          {looped.map((item, i) => (
            <div key={`${item.id}-${i}`} className="shrink-0 overflow-hidden" style={{ height: ITEM_HEIGHT }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small looping thumbnail strip, not a primary content image */}
              <img src={item.src} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <BracketFrame size={40} strokeWidth={1.2} className="scale-x-[-1] text-primary/70" />

      <div className="font-caption ml-2 text-[10px] tracking-widest text-foreground-subtle uppercase">
        <span className="text-primary">{ITEMS[active].index}</span> — {ITEMS[active].label}
      </div>

      <style>{`
        @keyframes reel-scroll {
          from { transform: translateY(0); }
          to { transform: translateY(-${ITEM_HEIGHT * ITEMS.length}px); }
        }
        .reel-track {
          animation-name: reel-scroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .reel-track { animation: none; }
        }
      `}</style>
    </div>
  );
}

export default ProjectReel;
