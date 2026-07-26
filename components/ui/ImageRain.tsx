"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";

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

interface ImageRainProps {
  images: string[];
  /** Bump this to spawn a new batch — increment it on click, e.g. `setTrigger((t) => t + 1)`. */
  trigger: number;
  /** Fire a batch immediately on mount too, instead of only on `trigger` changes — for
   * page-entrance effects (money rain) rather than click-triggered ones (dachshund rain). */
  spawnOnMount?: boolean;
  spawnCount?: number;
  maxAlive?: number;
  lifetimeMs?: number;
}

export function ImageRain({
  images,
  trigger,
  spawnOnMount = false,
  spawnCount = 16,
  maxAlive = 120,
  lifetimeMs = 9000,
}: ImageRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<FallingImage[]>([]);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const isFirstRun = useRef(true);

  const spawnBatch = () => {
    const engine = engineRef.current;
    const loadedImages = imagesRef.current;
    if (!engine || loadedImages.length === 0) return;

    for (let i = 0; i < spawnCount; i++) {
      const img = loadedImages[i % loadedImages.length];
      const size = 46 + Math.random() * 26;
      const aspect = img.naturalWidth && img.naturalHeight ? img.naturalHeight / img.naturalWidth : 0.6;
      const width = size;
      const height = size * aspect;
      const startX = window.innerWidth / 2 + (Math.random() - 0.5) * 300;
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
    engineRef.current = engine;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const ground = Matter.Bodies.rectangle(window.innerWidth / 2, window.innerHeight + 40, window.innerWidth * 2, 80, {
      isStatic: true,
    });
    const leftWall = Matter.Bodies.rectangle(-40, window.innerHeight / 2, 80, window.innerHeight * 2, { isStatic: true });
    const rightWall = Matter.Bodies.rectangle(window.innerWidth + 40, window.innerHeight / 2, 80, window.innerHeight * 2, {
      isStatic: true,
    });
    Matter.Composite.add(engine.world, [ground, leftWall, rightWall]);

    imagesRef.current = images.map((src) => {
      const img = new window.Image();
      img.src = src;
      return img;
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
        const fadeOut = age > lifetimeMs - FADE_MS ? Math.max(0, (lifetimeMs - age) / FADE_MS) : 1;
        const { x, y } = d.body.position;
        ctx.save();
        ctx.globalAlpha = fadeOut;
        ctx.translate(x, y);
        ctx.rotate(d.body.angle);
        ctx.drawImage(d.img, -d.width / 2, -d.height / 2, d.width, d.height);
        ctx.restore();
        return true;
      });
      raf = requestAnimationFrame(render);
    };
    render();

    if (spawnOnMount) spawnBatch();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      bodiesRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Spawns a batch on every increment of `trigger` — skips the initial
  // mount value so it doesn't double-fire alongside `spawnOnMount`.
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    spawnBatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[999]" />;
}
