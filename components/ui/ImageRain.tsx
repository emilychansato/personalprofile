"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";
import { onAppLoaded, isAppLoaded } from "@/lib/appLoaded";
import { onNextPageRevealed } from "@/lib/pageTransition";

// Generalized from Emily's Matter.js "ball pool" reference + her original
// DachshundRainPhysics.jsx draft — a real npm dependency + client component
// instead of a dynamically-injected CDN <script> (doesn't play well with
// Next.js), drawing whatever real photos are passed in (rotated to match
// each body's physics angle) instead of the draft's placeholder rectangles.
// Used for both the dachshund rain (ArchivalFragments) and the money rain
// (Work page entrance).
const FADE_MS = 1500;

interface FallingImage {
  body: Matter.Body;
  img: HTMLImageElement;
  width: number;
  height: number;
  createdAt: number;
}

interface LoadedImage {
  el: HTMLImageElement;
  scale: number;
}

/** A plain URL, or `{ src, scale }` to shrink/grow just that one image relative
 * to the others — for a source image with a genuinely different real-world
 * aspect ratio (e.g. Canada's vertical $10 bill) rather than a sizing bug. */
type ImageRainSource = string | { src: string; scale?: number };

interface ImageRainProps {
  images: ImageRainSource[];
  /** Bump this to spawn a new batch — increment it on click, e.g. `setTrigger((t) => t + 1)`. */
  trigger: number;
  /** Fire a batch immediately on mount too, instead of only on `trigger` changes — for
   * page-entrance effects (money rain) rather than click-triggered ones (dachshund rain). */
  spawnOnMount?: boolean;
  /** Hold off the `spawnOnMount` batch until LoadingScreen has actually finished
   * (see lib/appLoaded.ts) — otherwise a page-entrance rain fires while the
   * loading overlay is still covering the whole viewport, wasting it. */
  waitForAppLoad?: boolean;
  spawnCount?: number;
  maxAlive?: number;
  lifetimeMs?: number;
  minSize?: number;
  maxSize?: number;
  /** Multiplies gravity — 1 is normal fall speed, <1 falls slower. */
  gravityScale?: number;
  /** When provided, the canvas only draws while this element is actually in
   * the viewport. The canvas itself is always `fixed inset-0` (full
   * viewport) so a page-entrance rain reads correctly regardless of scroll
   * position at spawn time -- but that same full-viewport coverage meant a
   * still-falling batch (up to ~10s: lifetimeMs + FADE_MS) stayed visible
   * over whatever content the visitor had since scrolled to, not just the
   * section that spawned it. This hides it the moment that section leaves
   * view instead, without touching the physics (still runs, just isn't
   * drawn) so it resumes correctly if scrolled back.
   */
  boundToRef?: React.RefObject<HTMLElement | null>;
}

export function ImageRain({
  images,
  trigger,
  spawnOnMount = false,
  waitForAppLoad = false,
  spawnCount = 16,
  maxAlive = 120,
  lifetimeMs = 9000,
  minSize = 46,
  maxSize = 72,
  gravityScale = 1,
  boundToRef,
}: ImageRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visibleRef = useRef(true);
  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<FallingImage[]>([]);
  const imagesRef = useRef<LoadedImage[]>([]);
  // Tracks the last `trigger` value actually spawned for, not just "has this
  // effect run before" — a plain boolean flag isn't safe here because React's
  // Strict Mode dev double-invoke (mount -> cleanup -> mount) runs this
  // effect body twice for the very same trigger value, and a boolean flip
  // to false on the first pass would make the second pass spawn a batch it
  // shouldn't (that's what was raining dachshunds on page load in dev).
  const lastSpawnedTrigger = useRef(trigger);

  const spawnBatch = () => {
    const engine = engineRef.current;
    const loadedImages = imagesRef.current;
    if (!engine || loadedImages.length === 0) return;

    for (let i = 0; i < spawnCount; i++) {
      const { el: img, scale } = loadedImages[i % loadedImages.length];
      const size = (minSize + Math.random() * (maxSize - minSize)) * scale;
      const aspect = img.naturalWidth && img.naturalHeight ? img.naturalHeight / img.naturalWidth : 0.6;
      const width = size;
      const height = size * aspect;
      // A fixed 300px spawn width read fine for a smaller batch (dachshunds,
      // 32) but packed a larger batch (money, 80) into the same narrow band,
      // making it clump straight down instead of spraying across the top.
      // Scaling with viewport width keeps it looking like actual rain
      // regardless of how many images are in a given batch.
      const spreadWidth = Math.min(window.innerWidth * 0.8, 1200);
      const startX = window.innerWidth / 2 + (Math.random() - 0.5) * spreadWidth;
      const body = Matter.Bodies.circle(startX, -60 - Math.random() * 200, Math.max(width, height) / 2.4, {
        restitution: 0.55,
        friction: 0.25,
        frictionAir: 0.01,
      });
      Matter.Body.setVelocity(body, { x: (Math.random() - 0.5) * 6, y: 2 + Math.random() * 3 });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.2);
      Matter.Composite.add(engine.world, body);
      bodiesRef.current.push({ body, img, width, height, createdAt: Date.now() });
    }

    if (bodiesRef.current.length > maxAlive) {
      const removed = bodiesRef.current.splice(0, bodiesRef.current.length - maxAlive);
      removed.forEach((d) => Matter.Composite.remove(engine.world, d.body));
    }
  };

  // Engine + render loop, set up once and kept alive for the page's lifetime
  // (cheap while empty) so repeated triggers just add to the same world
  // instead of tearing down and recreating physics each time.
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const engine = Matter.Engine.create();
    engine.gravity.y = gravityScale;
    engineRef.current = engine;

    const ground = Matter.Bodies.rectangle(window.innerWidth / 2, window.innerHeight + 40, window.innerWidth * 2, 80, {
      isStatic: true,
    });
    const leftWall = Matter.Bodies.rectangle(-40, window.innerHeight / 2, 80, window.innerHeight * 2, { isStatic: true });
    const rightWall = Matter.Bodies.rectangle(window.innerWidth + 40, window.innerHeight / 2, 80, window.innerHeight * 2, {
      isStatic: true,
    });
    Matter.Composite.add(engine.world, [ground, leftWall, rightWall]);

    // The ground/wall bodies above are positioned once, from whatever
    // window.innerWidth/innerHeight happen to be at mount. Mobile browsers
    // fire a "resize" event just from the address bar showing/hiding as the
    // page scrolls -- the old version of this function only resized the
    // canvas's own pixel buffer on that event, never moved the ground/walls
    // to match. If the viewport height then changed (address bar toggling
    // shortly after the money rain had already started falling), the floor
    // stayed wherever it was originally, no longer lined up with the
    // canvas's new visible bottom -- bills would land floating mid-canvas
    // with dead empty space below them, reading as the animation randomly
    // stopping partway instead of a normal landing.
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      Matter.Body.setPosition(ground, { x: window.innerWidth / 2, y: window.innerHeight + 40 });
      Matter.Body.setPosition(leftWall, { x: -40, y: window.innerHeight / 2 });
      Matter.Body.setPosition(rightWall, { x: window.innerWidth + 40, y: window.innerHeight / 2 });
    };
    resize();
    window.addEventListener("resize", resize);

    let observer: IntersectionObserver | undefined;
    if (boundToRef?.current) {
      observer = new IntersectionObserver(([entry]) => {
        visibleRef.current = entry.isIntersecting;
      });
      observer.observe(boundToRef.current);
    }

    imagesRef.current = images.map((source) => {
      const isObject = typeof source === "object";
      const img = new window.Image();
      img.src = isObject ? source.src : source;
      return { el: img, scale: (isObject && source.scale) || 1 };
    });

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    let raf: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = Date.now();
      bodiesRef.current = bodiesRef.current.filter((d) => {
        const age = now - d.createdAt;
        if (age > lifetimeMs) {
          Matter.Composite.remove(engine.world, d.body);
          return false;
        }
        // Physics/lifetime bookkeeping (above and the `return true` below)
        // stays unconditional even while hidden -- only the actual paint
        // is skipped, so a batch that outlives its section scrolling out
        // of view still expires/resumes correctly rather than piling up.
        if (visibleRef.current) {
          const fadeOut = age > lifetimeMs - FADE_MS ? Math.max(0, (lifetimeMs - age) / FADE_MS) : 1;
          const { x, y } = d.body.position;
          ctx.save();
          ctx.globalAlpha = fadeOut;
          ctx.translate(x, y);
          ctx.rotate(d.body.angle);
          // A missing/broken image (404, deleted asset, etc.) can throw when
          // drawn — without this guard, one bad src silently killed the
          // entire requestAnimationFrame loop, stopping every falling image,
          // not just its own. complete/naturalWidth also skips draws before
          // the image has actually finished loading.
          if (d.img.complete && d.img.naturalWidth > 0) {
            try {
              ctx.drawImage(d.img, -d.width / 2, -d.height / 2, d.width, d.height);
            } catch {
              // Broken image — skip drawing it, keep the loop alive.
            }
          }
          ctx.restore();
        }
        return true;
      });
      raf = requestAnimationFrame(render);
    };
    render();

    let unsubscribeWait: (() => void) | undefined;
    if (spawnOnMount) {
      if (waitForAppLoad) {
        // The very first page load: wait for LoadingScreen to actually
        // finish. A later client-side navigation: the app already finished
        // loading long ago, so that signal would fire immediately, before
        // this page has even finished its own entrance -- wait for the
        // wipe's reveal instead, so the money always rains after landing,
        // not while the panel is still sliding away.
        unsubscribeWait = isAppLoaded() ? onNextPageRevealed(spawnBatch) : onAppLoaded(spawnBatch);
      } else {
        spawnBatch();
      }
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      observer?.disconnect();
      unsubscribeWait?.();
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      bodiesRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Spawns a batch only when `trigger` has actually changed from the last
  // value this effect spawned for — not just "this effect has run before".
  useEffect(() => {
    if (trigger === lastSpawnedTrigger.current) return;
    lastSpawnedTrigger.current = trigger;
    spawnBatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[999]" />;
}
