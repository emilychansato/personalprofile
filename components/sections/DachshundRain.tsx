"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";

// Adapted from Emily's Matter.js "ball pool" reference + her own
// DachshundRainPhysics.jsx draft — rebuilt as a proper client component
// (real npm dependency instead of a dynamically-injected CDN <script>,
// which doesn't play well with Next.js) and drawing her three real photos
// instead of the draft's placeholder canvas rectangles.
const DACHSHUND_IMAGES = [
  "/animations/dachshund/dachshund.png",
  "/animations/dachshund/dachshund 2.png",
  "/animations/dachshund/dachshund 3.png",
];

const SPAWN_COUNT = 16;
const MAX_ALIVE = 80;
const LIFETIME_MS = 9000;
const FADE_MS = 1500;

interface FallingDachshund {
  body: Matter.Body;
  img: HTMLImageElement;
  width: number;
  height: number;
  createdAt: number;
}

/** Bumps `trigger` to spawn a new batch — increment it on click, e.g. `setTrigger((t) => t + 1)`. */
export function DachshundRain({ trigger }: { trigger: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<FallingDachshund[]>([]);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const isFirstRun = useRef(true);

  // Engine + render loop, set up once and kept alive for the page's lifetime
  // (cheap while empty) so repeated clicks just add to the same world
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

    imagesRef.current = DACHSHUND_IMAGES.map((src) => {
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
        if (age > LIFETIME_MS) {
          Matter.Composite.remove(engine.world, d.body);
          return false;
        }
        const fadeOut = age > LIFETIME_MS - FADE_MS ? Math.max(0, (LIFETIME_MS - age) / FADE_MS) : 1;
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

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      bodiesRef.current = [];
    };
  }, []);

  // Spawns a batch on every increment of `trigger` — skips the initial
  // mount value (0) so it doesn't fire on page load.
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const engine = engineRef.current;
    const images = imagesRef.current;
    if (!engine || images.length === 0) return;

    for (let i = 0; i < SPAWN_COUNT; i++) {
      const img = images[i % images.length];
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

    if (bodiesRef.current.length > MAX_ALIVE) {
      const removed = bodiesRef.current.splice(0, bodiesRef.current.length - MAX_ALIVE);
      removed.forEach((d) => Matter.Composite.remove(engine.world, d.body));
    }
  }, [trigger]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[999]" />;
}
