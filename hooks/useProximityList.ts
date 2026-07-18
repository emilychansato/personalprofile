"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Falloff = "linear" | "smooth" | "sharp";

const FALLOFF_CURVES: Record<Falloff, (p: number) => number> = {
  linear: (p) => p,
  smooth: (p) => p * p * (3 - 2 * p),
  sharp: (p) => p * p * p,
};

interface UseProximityListOptions {
  proximityRadius?: number;
  falloff?: Falloff;
  smoothing?: number;
}

/**
 * Drives a `--effect` (0..1) CSS custom property on each registered item,
 * based on vertical distance from the pointer within a container — the
 * animation engine behind React Bits' LineSidebar, extracted so it can be
 * layered onto existing markup instead of replacing it.
 */
export function useProximityList({
  proximityRadius = 100,
  falloff = "smooth",
  smoothing = 100,
}: UseProximityListOptions = {}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const itemEls = useRef<(HTMLElement | null)[]>([]);
  const targets = useRef<number[]>([]);
  const current = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();

  // The frame loop calls itself recursively via rAF. Referencing `runFrame`
  // directly inside its own body would read it before its `const` is
  // initialized (a real TDZ hazard at definition time, even though the actual
  // *call* only happens later, once rAF fires) — so the recursive call goes
  // through a ref that's declared first and kept in sync via effect below.
  const runFrameRef = useRef<(now: number) => void>(() => {});

  const runFrame = useCallback(
    (now: number) => {
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      const tau = Math.max(smoothing, 1) / 1000;
      const k = 1 - Math.exp(-dt / tau);

      let moving = false;
      for (let i = 0; i < itemEls.current.length; i++) {
        const el = itemEls.current[i];
        if (!el) continue;
        const target = targets.current[i] || 0;
        const cur = current.current[i] || 0;
        const next = cur + (target - cur) * k;
        const settled = Math.abs(target - next) < 0.0015;
        const value = settled ? target : next;
        current.current[i] = value;
        el.style.setProperty("--effect", value.toFixed(4));
        if (!settled) moving = true;
      }

      rafRef.current = moving ? requestAnimationFrame((t) => runFrameRef.current(t)) : null;
    },
    [smoothing]
  );

  useEffect(() => {
    runFrameRef.current = runFrame;
  }, [runFrame]);

  const startLoop = useCallback(() => {
    if (rafRef.current != null) return;
    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame((t) => runFrameRef.current(t));
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (reducedMotion) return;
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const pointerY = e.clientY - rect.top;
      const ease = FALLOFF_CURVES[falloff];
      for (let i = 0; i < itemEls.current.length; i++) {
        const el = itemEls.current[i];
        if (!el) continue;
        // Measured via getBoundingClientRect on both sides rather than
        // el.offsetTop, which is relative to the nearest *positioned*
        // ancestor — not necessarily this container (e.g. a fixed-position
        // grandparent), which would silently put pointerY and each item's
        // center in two different coordinate systems.
        const elRect = el.getBoundingClientRect();
        const center = elRect.top - rect.top + elRect.height / 2;
        const distance = Math.abs(pointerY - center);
        targets.current[i] = ease(Math.max(0, 1 - distance / proximityRadius));
      }
      startLoop();
    },
    [falloff, proximityRadius, startLoop, reducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    targets.current = targets.current.map(() => 0);
    startLoop();
  }, [startLoop]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    },
    []
  );

  const itemRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      itemEls.current[index] = el;
    },
    []
  );

  return { containerRef, itemRef, handlePointerMove, handlePointerLeave };
}
