"use client";

import { useRef, useEffect, useState, type MouseEvent } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface FlowingMenuItem {
  link: string;
  text: string;
  image: string;
}

interface FlowingMenuProps {
  items?: FlowingMenuItem[];
  speed?: number;
  className?: string;
}

// Hover-reveal marquee list — each row swaps in a scrolling image strip on
// hover, sliding in from whichever edge the cursor entered. Sharp corners
// throughout (no pill/rounded treatment) to match this site's "Shapes:
// strictly Sharp" rule, unlike the upstream ReactBits default.
export function FlowingMenu({ items = [], speed = 18, className }: FlowingMenuProps) {
  return (
    <div className={cn("w-full border-y border-border-strong/40", className)}>
      <nav className="flex flex-col">
        {items.map((item, idx) => (
          <MenuItem key={item.text} {...item} speed={speed} isFirst={idx === 0} />
        ))}
      </nav>
    </div>
  );
}

interface MenuItemProps extends FlowingMenuItem {
  speed: number;
  isFirst: boolean;
}

function MenuItem({ link, text, image, speed, isFirst }: MenuItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [repetitions, setRepetitions] = useState(4);

  const animationDefaults = { duration: 0.6, ease: "expo.out" };

  const findClosestEdge = (mouseX: number, mouseY: number, width: number, height: number): "top" | "bottom" => {
    const topEdgeDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
    const bottomEdgeDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
    return topEdgeDist < bottomEdgeDist ? "top" : "bottom";
  };

  useEffect(() => {
    const calculateRepetitions = () => {
      const marqueeContent = marqueeInnerRef.current?.querySelector<HTMLElement>(".marquee-part");
      if (!marqueeContent) return;
      const contentWidth = marqueeContent.offsetWidth;
      if (!contentWidth) return;
      const needed = Math.ceil(window.innerWidth / contentWidth) + 2;
      setRepetitions(Math.max(4, needed));
    };

    calculateRepetitions();
    window.addEventListener("resize", calculateRepetitions);
    return () => window.removeEventListener("resize", calculateRepetitions);
  }, [text, image]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const marqueeContent = marqueeInnerRef.current?.querySelector<HTMLElement>(".marquee-part");
      if (!marqueeContent || !marqueeInnerRef.current) return;
      const contentWidth = marqueeContent.offsetWidth;
      if (!contentWidth) return;

      animationRef.current?.kill();
      animationRef.current = gsap.to(marqueeInnerRef.current, {
        x: -contentWidth,
        duration: speed,
        ease: "none",
        repeat: -1,
      });
    }, 50);

    return () => {
      clearTimeout(timer);
      animationRef.current?.kill();
    };
  }, [text, image, repetitions, speed]);

  const handleMouseEnter = (ev: MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

    gsap
      .timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" }, 0)
      .set(marqueeInnerRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0)
      .to([marqueeRef.current, marqueeInnerRef.current], { y: "0%" }, 0);
  };

  const handleMouseLeave = (ev: MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

    gsap
      .timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" }, 0)
      .to(marqueeInnerRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0);
  };

  return (
    <div
      ref={itemRef}
      className="relative flex-1 overflow-hidden text-center"
      style={{ borderTop: isFirst ? "none" : "1px solid var(--border-strong)" }}
    >
      <a
        href={link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="font-serif relative flex h-full cursor-pointer items-center justify-center py-10 text-4xl text-foreground italic no-underline sm:text-5xl"
      >
        {text}
      </a>
      <div ref={marqueeRef} className="pointer-events-none absolute top-0 left-0 h-full w-full translate-y-[101%] overflow-hidden bg-primary">
        <div ref={marqueeInnerRef} className="flex h-full w-fit">
          {Array.from({ length: repetitions }).map((_, idx) => (
            <div className="marquee-part flex flex-shrink-0 items-center" key={idx}>
              <span className="font-caption px-6 text-xs text-primary-foreground">{text}</span>
              <div className="mx-6 my-4 h-20 w-32 flex-shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FlowingMenu;
