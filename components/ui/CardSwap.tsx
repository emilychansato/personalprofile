"use client";

import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
  type RefAttributes,
} from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./CardSwap.module.css";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  customClass?: string;
  /** Injected by CardSwap — true for whichever card currently sits at the front of the row. */
  isFront?: boolean;
}

// Lets content nested inside a <Card> (e.g. a "dive deeper" link) know whether
// its card is currently frontmost, without CardSwap having to reach past Card
// into arbitrary consumer markup.
const CardFrontContext = createContext(false);
export const useCardFront = () => useContext(CardFrontContext);

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ customClass, className, isFront, children, ...rest }, ref) => (
    <div
      ref={ref}
      {...rest}
      data-front={isFront ? "true" : "false"}
      className={cn(styles.card, "group", customClass, className)}
    >
      <CardFrontContext.Provider value={!!isFront}>{children}</CardFrontContext.Provider>
    </div>
  )
);
Card.displayName = "Card";

interface Slot {
  x: number;
  zIndex: number;
}

// A flat horizontal row, centered on the container: slot 0 is leftmost,
// slot (total-1) is rightmost — the "back" of the line.
function makeSlot(i: number, spacing: number, total: number): Slot {
  return {
    x: (i - (total - 1) / 2) * spacing,
    zIndex: total - i,
  };
}

function placeNow(el: HTMLElement, slot: Slot) {
  gsap.set(el, {
    x: slot.x,
    y: 0,
    xPercent: -50,
    yPercent: -50,
    zIndex: slot.zIndex,
    force3D: true,
  });
}

export interface CardSwapProps {
  width?: number | string;
  height?: number | string;
  /** Horizontal distance in px between each card's center in the row. */
  spacing?: number;
  delay?: number;
  pauseOnHover?: boolean;
  /** Called whenever a card is brought to the front, whether by click or keyboard. */
  onCardClick?: (idx: number) => void;
  className?: string;
  children: ReactNode;
}

export function CardSwap({
  width = 500,
  height = 400,
  spacing = 160,
  delay = 5000,
  pauseOnHover = false,
  onCardClick,
  className,
  children,
}: CardSwapProps) {
  const reducedMotion = usePrefersReducedMotion();

  const childArr = useMemo(
    () =>
      Children.toArray(children).filter(isValidElement) as ReactElement<
        CardProps & RefAttributes<HTMLDivElement>
      >[],
    [children]
  );

  // A plain mutable array (not React refs) so that attaching each card's DOM
  // node is a callback-ref side effect, never a value read during render —
  // reading ref.current during render is what react-hooks/refs flags.
  const els = useRef<(HTMLDivElement | null)[]>([]);

  const order = useRef(Array.from({ length: childArr.length }, (_, i) => i));
  const [frontIndex, setFrontIndex] = useState(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const intervalRef = useRef<number | undefined>(undefined);
  const container = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);

  const total = childArr.length;

  // Animates every card straight to its slot in `newOrder` — the card moving
  // from the front slides the full width of the row to become the new last
  // (back) card, while everyone else shifts left by one slot, all at once.
  const applyOrder = (newOrder: number[], duration: number, ease: string) => {
    tlRef.current?.kill();
    const tl = gsap.timeline();
    tlRef.current = tl;

    newOrder.forEach((childIdx, slotIdx) => {
      const el = els.current[childIdx];
      if (!el) return;
      const slot = makeSlot(slotIdx, spacing, total);
      if (reducedMotion) {
        placeNow(el, slot);
      } else {
        tl.set(el, { zIndex: slot.zIndex }, 0);
        tl.to(el, { x: slot.x, duration, ease }, 0);
      }
    });

    order.current = newOrder;
    setFrontIndex(newOrder[0]);
  };

  // The ambient idle loop: front card slides across to become the new back.
  const autoAdvance = () => {
    if (order.current.length < 2) return;
    const [front, ...rest] = order.current;
    applyOrder([...rest, front], 1.1, "power2.inOut");
  };

  const restartInterval = () => {
    window.clearInterval(intervalRef.current);
    if (reducedMotion || (pauseOnHover && isHovering.current)) return;
    intervalRef.current = window.setInterval(autoAdvance, delay);
  };

  // User-directed selection: reorder so `idx` leads the row. Always resets to
  // strict sequential order from `idx` (idx, idx+1, idx+2, ... wrapping)
  // rather than preserving whatever order the row happened to be in, so it
  // never ends up in a scrambled sequence after a few clicks.
  const bringToFront = (idx: number) => {
    if (order.current[0] === idx) return;
    const newOrder = Array.from({ length: total }, (_, i) => (idx + i) % total);
    applyOrder(newOrder, 0.6, "power3.out");
    restartInterval();
  };

  useEffect(() => {
    els.current.forEach((el, i) => {
      if (el) placeNow(el, makeSlot(i, spacing, total));
    });

    // Respect prefers-reduced-motion: place the row once and skip the
    // recurring auto-advance loop entirely, rather than fighting the OS setting.
    if (reducedMotion) return;

    intervalRef.current = window.setInterval(autoAdvance, delay);

    const node = container.current;
    if (pauseOnHover) {
      const pause = () => {
        isHovering.current = true;
        tlRef.current?.pause();
        window.clearInterval(intervalRef.current);
      };
      const resume = () => {
        isHovering.current = false;
        tlRef.current?.play();
        intervalRef.current = window.setInterval(autoAdvance, delay);
      };
      node?.addEventListener("mouseenter", pause);
      node?.addEventListener("mouseleave", resume);
      return () => {
        node?.removeEventListener("mouseenter", pause);
        node?.removeEventListener("mouseleave", resume);
        window.clearInterval(intervalRef.current);
      };
    }
    return () => window.clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spacing, delay, pauseOnHover, reducedMotion]);

  // cloneElement necessarily forwards a ref (as a callback, never read here
  // during render — only populated for later use in effects/handlers above).
  // eslint-disable-next-line react-hooks/refs
  const rendered = childArr.map((child, i) =>
    cloneElement(child, {
      key: i,
      ref: (el: HTMLDivElement | null) => {
        els.current[i] = el;
      },
      style: { width, height, ...(child.props.style ?? {}) },
      isFront: i === frontIndex,
      role: child.props.role ?? "button",
      tabIndex: child.props.tabIndex ?? 0,
      onClick: (e: React.MouseEvent<HTMLDivElement>) => {
        child.props.onClick?.(e);
        bringToFront(i);
        onCardClick?.(i);
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
        child.props.onKeyDown?.(e);
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          bringToFront(i);
          onCardClick?.(i);
        }
      },
    })
  );

  return (
    <div ref={container} className={cn(styles.container, className)} style={{ width, height }}>
      {rendered}
    </div>
  );
}

export default CardSwap;
