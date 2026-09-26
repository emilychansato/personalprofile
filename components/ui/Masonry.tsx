"use client";

import { gsap } from "gsap";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./Masonry.module.css";

export interface MasonryItem {
  id: string;
  img: string;
  /** Optional fallback: opened in a new tab on click only when `onItemClick` isn't provided. */
  url?: string;
  height: number;
}

interface GridItem<T extends MasonryItem> {
  item: T;
  x: number;
  y: number;
  w: number;
  h: number;
}

type AnimateFrom = "top" | "bottom" | "left" | "right" | "center" | "random";

export interface MasonryProps<T extends MasonryItem> {
  items: T[];
  ease?: string;
  duration?: number;
  stagger?: number;
  animateFrom?: AnimateFrom;
  scaleOnHover?: boolean;
  hoverScale?: number;
  blurToFocus?: boolean;
  colorShiftOnHover?: boolean;
  /** Each item starts desaturated and fades to full color the first time it
   * scrolls into view (one-shot per item, via IntersectionObserver) -- "the
   * archive coming into focus" rather than a continuous scroll-scrub. */
  desaturateOnScroll?: boolean;
  onItemClick?: (item: T, index: number) => void;
  className?: string;
}

function useMedia<T>(queries: string[], values: T[], defaultValue: T): T {
  // matchMedia doesn't exist during SSR — this component renders once
  // server-side same as any "use client" component, so the lazy useState
  // initializer below must not touch it unguarded.
  const get = () => {
    if (typeof window === "undefined") return defaultValue;
    return values[queries.findIndex((q) => matchMedia(q).matches)] ?? defaultValue;
  };
  const [value, setValue] = useState<T>(get);

  useEffect(() => {
    const handler = () => setValue(get);
    const mqls = queries.map((q) => matchMedia(q));
    mqls.forEach((mql) => mql.addEventListener("change", handler));
    return () => mqls.forEach((mql) => mql.removeEventListener("change", handler));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queries]);

  return value;
}

function useMeasure<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return [ref, size] as const;
}

export default function Masonry<T extends MasonryItem>({
  items,
  ease = "power3.out",
  duration = 0.6,
  stagger = 0.05,
  animateFrom = "bottom",
  scaleOnHover = true,
  hoverScale = 0.95,
  blurToFocus = true,
  colorShiftOnHover = false,
  desaturateOnScroll = false,
  onItemClick,
  className,
}: MasonryProps<T>) {
  const reducedMotion = usePrefersReducedMotion();
  // Fallback (sub-400px, e.g. a 375px iPhone SE) was 1 -- a single
  // undifferentiated column of same-treatment photos, the exact "desktop
  // grid just collapsed" feeling small phones shouldn't have. Bumped to 2 so
  // the gallery keeps a real rhythm (staggered column heights) even at the
  // smallest common phone width, matching how Archival Fragments already
  // pairs cards two-up rather than one-per-row on mobile.
  const columns = useMedia(["(min-width:1500px)", "(min-width:1000px)", "(min-width:600px)", "(min-width:400px)"], [5, 4, 3, 2], 2);

  const [containerRef, { width }] = useMeasure<HTMLDivElement>();
  const [imagesReady, setImagesReady] = useState(false);

  const getInitialPosition = (item: GridItem<T>) => {
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return { x: item.x, y: item.y };

    let direction = animateFrom;
    if (animateFrom === "random") {
      const directions: AnimateFrom[] = ["top", "bottom", "left", "right"];
      direction = directions[Math.floor(Math.random() * directions.length)];
    }

    switch (direction) {
      case "top":
        return { x: item.x, y: -200 };
      case "bottom":
        return { x: item.x, y: window.innerHeight + 200 };
      case "left":
        return { x: -200, y: item.y };
      case "right":
        return { x: window.innerWidth + 200, y: item.y };
      case "center":
        return { x: containerRect.width / 2 - item.w / 2, y: containerRect.height / 2 - item.h / 2 };
      default:
        return { x: item.x, y: item.y + 100 };
    }
  };

  // Item heights are cycled from a fixed lookup table, not derived from real
  // image dimensions (see KarateArchive's HEIGHTS comment) -- there's no
  // layout reason to wait on every photo in a category to finish
  // downloading before revealing the grid. That used to gate the whole
  // reveal behind a Promise.all over every <img>, which was fine for small
  // placeholder images but meant a category with dozens of full-resolution
  // real photos sat blank until the very last one finished loading.
  // Each tile's own background-image now just paints whenever the browser
  // gets to it, independent of the GSAP reveal below.
  useEffect(() => {
    setImagesReady(true);
  }, [items]);

  const grid = useMemo<GridItem<T>[]>(() => {
    if (!width) return [];
    const colHeights = new Array(columns).fill(0);
    const columnWidth = width / columns;

    return items.map((child) => {
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = columnWidth * col;
      const height = child.height / 2;
      const y = colHeights[col];
      colHeights[col] += height;
      return { item: child, x, y, w: columnWidth, h: height };
    });
  }, [columns, items, width]);

  // Items are absolutely positioned, so this container needs an explicit
  // height tall enough to contain the tallest column -- derived from the
  // grid's own real layout rather than a hand-tuned estimate (which drifted
  // out of sync every time a category's photo count changed, letting the
  // tail of the grid overflow into whatever section came after it).
  const contentHeight = useMemo(() => grid.reduce((max, g) => Math.max(max, g.y + g.h), 0), [grid]);

  const hasMounted = useRef(false);

  useLayoutEffect(() => {
    if (!imagesReady) return;

    grid.forEach((gridItem, index) => {
      const selector = `[data-key="${gridItem.item.id}"]`;
      const animationProps = { x: gridItem.x, y: gridItem.y, width: gridItem.w, height: gridItem.h };

      if (reducedMotion) {
        gsap.set(selector, { opacity: 1, filter: "blur(0px)", ...animationProps });
        return;
      }

      if (!hasMounted.current) {
        const initialPos = getInitialPosition(gridItem);
        const initialState = {
          opacity: 0,
          x: initialPos.x,
          y: initialPos.y,
          width: gridItem.w,
          height: gridItem.h,
          ...(blurToFocus && { filter: "blur(10px)" }),
        };

        gsap.fromTo(selector, initialState, {
          opacity: 1,
          ...animationProps,
          ...(blurToFocus && { filter: "blur(0px)" }),
          duration: 0.8,
          ease: "power3.out",
          delay: index * stagger,
        });
      } else {
        gsap.to(selector, { ...animationProps, duration, ease, overwrite: "auto" });
      }
    });

    hasMounted.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grid, imagesReady, stagger, animateFrom, blurToFocus, duration, ease, reducedMotion]);

  // Each photo starts desaturated (see .itemImgDesaturated) and gets its
  // color back the first time it actually crosses into the viewport --
  // unobserving immediately after so it's a one-shot reveal per photo, not a
  // toggle that re-desaturates on scrolling back up.
  useEffect(() => {
    if (!desaturateOnScroll || !imagesReady || reducedMotion) return;

    const elements = grid
      .map((gridItem) => document.querySelector<HTMLElement>(`[data-key="${gridItem.item.id}"] .${styles.itemImg}`))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove(styles.itemImgDesaturated);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -10% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [desaturateOnScroll, imagesReady, reducedMotion, grid]);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>, item: T) => {
    if (reducedMotion) return;
    const element = e.currentTarget;
    const selector = `[data-key="${item.id}"]`;

    if (scaleOnHover) {
      gsap.to(selector, { scale: hoverScale, duration: 0.3, ease: "power2.out" });
    }
    if (colorShiftOnHover) {
      const overlay = element.querySelector<HTMLElement>(`.${styles.colorOverlay}`);
      if (overlay) gsap.to(overlay, { opacity: 0.3, duration: 0.3 });
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>, item: T) => {
    if (reducedMotion) return;
    const element = e.currentTarget;
    const selector = `[data-key="${item.id}"]`;

    if (scaleOnHover) {
      gsap.to(selector, { scale: 1, duration: 0.3, ease: "power2.out" });
    }
    if (colorShiftOnHover) {
      const overlay = element.querySelector<HTMLElement>(`.${styles.colorOverlay}`);
      if (overlay) gsap.to(overlay, { opacity: 0, duration: 0.3 });
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(styles.list, className)}
      style={contentHeight > 0 ? { height: contentHeight } : undefined}
    >
      {grid.map((gridItem, index) => {
        const { item } = gridItem;
        return (
          <div
            key={item.id}
            data-key={item.id}
            className={styles.itemWrapper}
            onClick={() => {
              if (onItemClick) onItemClick(item, index);
              else if (item.url) window.open(item.url, "_blank", "noopener");
            }}
            onMouseEnter={(e) => handleMouseEnter(e, item)}
            onMouseLeave={(e) => handleMouseLeave(e, item)}
          >
            <div
              className={cn(styles.itemImg, desaturateOnScroll && !reducedMotion && styles.itemImgDesaturated)}
              // Quoted -- an unquoted CSS url() can't contain spaces or
              // unescaped parentheses, and a few real filenames have both
              // ("IMG_3936 (1).JPG", "bc team 2022.jpg"). Unquoted, the
              // browser drops the whole declaration silently (no console
              // error), leaving that tile's background-image: none --
              // which read as a "gap" in the masonry grid, but was actually
              // just two specific photos never painting at all.
              style={{ backgroundImage: `url("${item.img}")` }}
            >
              {colorShiftOnHover && <div className={styles.colorOverlay} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}
