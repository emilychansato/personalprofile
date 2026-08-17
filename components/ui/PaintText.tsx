"use client";

import { useEffect, useMemo, useRef } from "react";

// Adapted from an Origin UI Framer code component ("Brush Reveal") -- ghost
// (dim) text that "paints in" to full color wherever the cursor's trail
// passes near a character, like tracing over it with a highlighter. Stripped
// the Framer-only `font` prop object and property-panel defaults; kept the
// actual mechanic (per-character proximity-to-pointer-path painting, with a
// fade-back-to-ghost auto-reset after the cursor moves away).
type Point = { x: number; y: number };
type PointerSegment = { end: Point; eventTime: number; start: Point };
type GlyphGeometry = { paintable: boolean; x: number; y: number };
type LocalSpace = { rect: DOMRect; scaleX: number; scaleY: number };

const PAINT_RESPONSE_MS = 90;
const RESET_FADE_MS = 600;
const BRUSH_TO_FONT_RATIO = 1.5;
const MINIMUM_BRUSH_RADIUS = 12;
const MAX_PENDING_SEGMENTS = 64;
const PROGRESS_EPSILON = 0.0001;

const isSpace = (character: string): boolean => character === " " || character === "\n" || character === "\t";

const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

const getDistanceToSegment = (point: Point, start: Point, end: Point): number => {
  const segmentX = end.x - start.x;
  const segmentY = end.y - start.y;
  const lengthSquared = segmentX * segmentX + segmentY * segmentY;
  if (lengthSquared === 0) return Math.hypot(point.x - start.x, point.y - start.y);
  const projection = clamp(((point.x - start.x) * segmentX + (point.y - start.y) * segmentY) / lengthSquared, 0, 1);
  const nearestX = start.x + segmentX * projection;
  const nearestY = start.y + segmentY * projection;
  return Math.hypot(point.x - nearestX, point.y - nearestY);
};

const getProximityFalloff = (distance: number, radius: number): number => {
  const proximity = clamp(1 - distance / radius, 0, 1);
  return proximity * proximity * (3 - 2 * proximity);
};

const segmentIntersectsExpandedRect = (segment: PointerSegment, rect: DOMRect, padding: number): boolean => {
  const minX = Math.min(segment.start.x, segment.end.x);
  const maxX = Math.max(segment.start.x, segment.end.x);
  const minY = Math.min(segment.start.y, segment.end.y);
  const maxY = Math.max(segment.start.y, segment.end.y);
  return maxX >= rect.left - padding && minX <= rect.right + padding && maxY >= rect.top - padding && minY <= rect.bottom + padding;
};

export function PaintText({
  text,
  className,
  paintColor = "var(--primary)",
  ghostColor = "rgba(127, 127, 127, 0.28)",
  autoResetDelay = 2.8,
  autoSweep = false,
  autoSweepIntervalMs = 4500,
}: {
  text: string;
  className?: string;
  paintColor?: string;
  ghostColor?: string;
  autoResetDelay?: number;
  /** Periodically self-triggers a left-to-right paint sweep, independent of
   * the cursor -- for a heading that's meant to be discovered/hovered but
   * otherwise just sits static with no cue that it's interactive at all. */
  autoSweep?: boolean;
  autoSweepIntervalMs?: number;
}) {
  const characters = useMemo(() => Array.from(text), [text]);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const glyphRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ghostRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const paintRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const autoResetMs = Math.max(0, autoResetDelay) * 1000;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let cancelled = false;
    let frameId: number | null = null;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;
    let previousFrameTime = performance.now();
    let previousPointer: Point | null = null;
    let currentPointer: Point | null = null;
    let lastPointerMoveTime = 0;
    let brushRadius = 108;
    let glyphGeometry: GlyphGeometry[] = [];
    let pendingSegments: PointerSegment[] = [];
    const paintProgress = characters.map(() => 0);
    const lastContactTimes = characters.map(() => 0);
    const reducedMotion = prefersReducedMotion();

    const applyProgress = (index: number, progress: number) => {
      const ghost = ghostRefs.current[index];
      const paint = paintRefs.current[index];
      if (!ghost || !paint) return;
      const previousProgress = paintProgress[index] ?? 0;
      if (Math.abs(previousProgress - progress) < PROGRESS_EPSILON) return;
      paintProgress[index] = progress;
      paint.style.opacity = String(progress);
      ghost.style.opacity = String(1 - progress);
    };

    const resetAllGlyphs = () => {
      for (let index = 0; index < characters.length; index += 1) {
        paintProgress[index] = 0;
        lastContactTimes[index] = 0;
        const ghost = ghostRefs.current[index];
        const paint = paintRefs.current[index];
        if (ghost) ghost.style.opacity = "1";
        if (paint) paint.style.opacity = "0";
      }
    };

    const getLocalSpace = (): LocalSpace => {
      const rect = wrapper.getBoundingClientRect();
      return {
        rect,
        scaleX: rect.width / Math.max(1, wrapper.clientWidth) || 1,
        scaleY: rect.height / Math.max(1, wrapper.clientHeight) || 1,
      };
    };

    const measureGeometry = () => {
      const { rect: wrapperRect, scaleX, scaleY } = getLocalSpace();
      const computedFontSize = Number.parseFloat(window.getComputedStyle(wrapper).fontSize);
      if (Number.isFinite(computedFontSize)) {
        brushRadius = Math.max(MINIMUM_BRUSH_RADIUS, computedFontSize * BRUSH_TO_FONT_RATIO);
      }
      glyphGeometry = characters.map((character, index) => {
        const glyph = glyphRefs.current[index];
        if (!glyph || isSpace(character)) return { paintable: false, x: 0, y: 0 };
        const rect = glyph.getBoundingClientRect();
        return {
          paintable: true,
          x: (rect.left - wrapperRect.left + rect.width / 2) / scaleX,
          y: (rect.top - wrapperRect.top + rect.height / 2) / scaleY,
        };
      });
      previousPointer = currentPointer;
      pendingSegments = [];
    };

    const toLocalPoint = (point: Point, localSpace: LocalSpace): Point => {
      const { rect, scaleX, scaleY } = localSpace;
      return { x: (point.x - rect.left) / scaleX, y: (point.y - rect.top) / scaleY };
    };

    const clearResetTimer = () => {
      if (!resetTimer) return;
      clearTimeout(resetTimer);
      resetTimer = null;
    };

    const ensureAnimation = () => {
      if (frameId !== null || cancelled) return;
      clearResetTimer();
      previousFrameTime = performance.now();
      frameId = requestAnimationFrame(runFrame);
    };

    const scheduleNextReset = (currentTime: number) => {
      if (autoResetMs <= 0 || resetTimer || cancelled) return;
      let earliestResetTime = Number.POSITIVE_INFINITY;
      for (let index = 0; index < paintProgress.length; index += 1) {
        if ((paintProgress[index] ?? 0) <= PROGRESS_EPSILON) continue;
        const lastContactTime = lastContactTimes[index] ?? 0;
        if (lastContactTime <= 0) continue;
        earliestResetTime = Math.min(earliestResetTime, lastContactTime + autoResetMs);
      }
      if (!Number.isFinite(earliestResetTime)) return;
      const delay = Math.max(0, earliestResetTime - currentTime);
      resetTimer = setTimeout(() => {
        resetTimer = null;
        ensureAnimation();
      }, delay);
    };

    const runFrame: FrameRequestCallback = (currentTime) => {
      frameId = null;
      const elapsed = Math.max(1, currentTime - previousFrameTime);
      previousFrameTime = currentTime;
      const pointerIsFresh = currentPointer !== null && (autoResetMs <= 0 || currentTime - lastPointerMoveTime < autoResetMs);
      const segments = pendingSegments;
      pendingSegments = [];
      const localSpace = pointerIsFresh || segments.length > 0 ? getLocalSpace() : null;
      const localSegments = localSpace
        ? segments.map((segment) => ({
            end: toLocalPoint(segment.end, localSpace),
            eventTime: segment.eventTime,
            start: toLocalPoint(segment.start, localSpace),
          }))
        : [];
      const localPointer = currentPointer && localSpace ? toLocalPoint(currentPointer, localSpace) : null;
      let needsNextFrame = false;

      for (let index = 0; index < glyphGeometry.length; index += 1) {
        const geometry = glyphGeometry[index];
        if (!geometry?.paintable) continue;

        let progress = paintProgress[index] ?? 0;
        const pointerDistance = localPointer ? Math.hypot(geometry.x - localPointer.x, geometry.y - localPointer.y) : Number.POSITIVE_INFINITY;
        let minimumDistance = pointerDistance;
        let latestContactTime = 0;

        for (const segment of localSegments) {
          const distance = getDistanceToSegment(geometry, segment.start, segment.end);
          if (distance < minimumDistance) minimumDistance = distance;
          if (distance < brushRadius) latestContactTime = Math.max(latestContactTime, segment.eventTime);
        }

        const falloff = getProximityFalloff(minimumDistance, brushRadius);
        if (pointerIsFresh && falloff > 0) {
          lastContactTimes[index] = Math.max(latestContactTime, currentTime);
          const response = reducedMotion ? 1 : 1 - Math.exp(-(elapsed * falloff) / PAINT_RESPONSE_MS);
          const nextProgress = reducedMotion ? 1 : progress + (1 - progress) * response;
          applyProgress(index, nextProgress);
          progress = nextProgress;
          const pointerFalloff = getProximityFalloff(pointerDistance, brushRadius);
          if (!reducedMotion && pointerFalloff > 0 && progress < 1 - PROGRESS_EPSILON) needsNextFrame = true;
          continue;
        }

        const lastContactTime = lastContactTimes[index] ?? 0;
        const resetDue = autoResetMs > 0 && lastContactTime > 0 && currentTime >= lastContactTime + autoResetMs;
        if (!resetDue) continue;

        const nextProgress = reducedMotion ? 0 : Math.max(0, progress - elapsed / RESET_FADE_MS);
        applyProgress(index, nextProgress);
        progress = nextProgress;
        if (progress > PROGRESS_EPSILON) needsNextFrame = true;
      }

      previousPointer = currentPointer;
      if (needsNextFrame || pendingSegments.length > 0) {
        frameId = requestAnimationFrame(runFrame);
        return;
      }
      scheduleNextReset(currentTime);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const point = { x: event.clientX, y: event.clientY };
      const eventTime = performance.now();
      const segment: PointerSegment = { end: point, eventTime, start: previousPointer ?? point };
      previousPointer = point;
      currentPointer = point;
      lastPointerMoveTime = eventTime;
      const localSpace = getLocalSpace();
      if (!segmentIntersectsExpandedRect(segment, localSpace.rect, brushRadius * Math.max(localSpace.scaleX, localSpace.scaleY))) return;
      pendingSegments.push(segment);
      if (pendingSegments.length > MAX_PENDING_SEGMENTS) pendingSegments.splice(0, pendingSegments.length - MAX_PENDING_SEGMENTS);
      ensureAnimation();
    };

    // Self-triggered sweep: paints each character in, left to right, on a
    // stagger -- then leans on the *existing* pointer-driven reset logic
    // above to fade them back to ghost (by backdating lastContactTimes as
    // if the cursor had just brushed past), rather than a second parallel
    // fade system.
    const sweepTimeouts: ReturnType<typeof setTimeout>[] = [];
    const runAutoSweep = () => {
      if (cancelled) return;
      let stagger = 0;
      characters.forEach((character, idx) => {
        if (isSpace(character)) return;
        sweepTimeouts.push(
          setTimeout(() => {
            if (cancelled) return;
            applyProgress(idx, 1);
            lastContactTimes[idx] = performance.now();
            ensureAnimation();
          }, stagger)
        );
        stagger += 45;
      });
    };

    let sweepInterval: ReturnType<typeof setInterval> | undefined;
    if (autoSweep) {
      const firstSweep = setTimeout(runAutoSweep, 900);
      sweepTimeouts.push(firstSweep);
      sweepInterval = setInterval(runAutoSweep, autoSweepIntervalMs);
    }

    resetAllGlyphs();
    measureGeometry();

    const resizeObserver = new ResizeObserver(measureGeometry);
    resizeObserver.observe(wrapper);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    void document.fonts?.ready.then(() => {
      if (!cancelled) measureGeometry();
    });

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      clearResetTimer();
      sweepTimeouts.forEach(clearTimeout);
      if (sweepInterval) clearInterval(sweepInterval);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [autoResetMs, characters, autoSweep, autoSweepIntervalMs]);

  return (
    <span ref={wrapperRef} aria-label={text} className={className} style={{ cursor: "crosshair", touchAction: "none" }}>
      {characters.map((character, index) =>
        isSpace(character) ? (
          <span key={`space-${index}`} style={{ display: "inline-block", whiteSpace: "pre" }}>
            {character === " " ? " " : character}
          </span>
        ) : (
          <span
            key={`${character}-${index}`}
            ref={(el) => {
              glyphRefs.current[index] = el;
            }}
            style={{ position: "relative", display: "inline-block", whiteSpace: "pre" }}
          >
            <span
              ref={(el) => {
                ghostRefs.current[index] = el;
              }}
              aria-hidden
              style={{ display: "inline-block", color: ghostColor, opacity: 1, whiteSpace: "pre", willChange: "opacity" }}
            >
              {character}
            </span>
            <span
              ref={(el) => {
                paintRefs.current[index] = el;
              }}
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                display: "inline-block",
                color: paintColor,
                opacity: 0,
                whiteSpace: "pre",
                willChange: "opacity",
              }}
            >
              {character}
            </span>
          </span>
        )
      )}
    </span>
  );
}

export default PaintText;
