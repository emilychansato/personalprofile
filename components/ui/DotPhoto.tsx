"use client";

import { useEffect, useRef } from "react";

// A photo redrawn as dots that scatter away from the pointer and spring back.
const W = 720;
const H = 860;
const SRC = "/hero/dot-hero.jpg";
const SPACING = 7; // canvas px between dots
const PUSH = 80; // radius the pointer clears

// Outlines of the two fighters, so the room behind them fades back. These are
// drawn for SRC: redraw them (or set them to []) if the photo changes.
const SHAPES: [number, number][][] = [
  [[265,40],[345,35],[418,45],[420,100],[390,130],[465,165],[470,240],[420,250],[400,330],[340,350],[345,470],[290,580],[260,650],[205,645],[205,590],[235,545],[262,450],[228,440],[232,345],[180,340],[170,290],[198,190],[280,130],[262,80]],
  [[395,250],[460,240],[490,290],[505,360],[530,430],[510,470],[550,560],[580,640],[660,750],[715,805],[700,850],[655,845],[640,790],[545,715],[450,625],[390,660],[380,750],[345,775],[245,785],[235,760],[290,740],[285,610],[330,560],[365,540],[345,480],[325,430],[370,400],[375,340],[400,310]],
];

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; bright: boolean };

function buildDots(img: HTMLImageElement): Dot[] {
  const photo = document.createElement("canvas");
  photo.width = W;
  photo.height = H;
  const g = photo.getContext("2d", { willReadFrequently: true });
  const mask = document.createElement("canvas");
  mask.width = W;
  mask.height = H;
  const q = mask.getContext("2d", { willReadFrequently: true });
  if (!g || !q) return [];

  g.drawImage(img, 0, 0, W, H);
  const pixels = g.getImageData(0, 0, W, H).data;

  if (SHAPES.length) {
    for (const shape of SHAPES) {
      q.beginPath();
      shape.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y)));
      q.fill();
    }
  } else {
    q.fillRect(0, 0, W, H);
  }
  const inside = q.getImageData(0, 0, W, H).data;

  const dots: Dot[] = [];
  for (let py = SPACING / 2; py < H; py += SPACING) {
    for (let px = SPACING / 2; px < W; px += SPACING) {
      const i = ((py | 0) * W + (px | 0)) * 4;
      const light = (pixels[i] * 0.3 + pixels[i + 1] * 0.59 + pixels[i + 2] * 0.11) / 255;
      const bright = inside[i + 3] > 127;
      const r = SPACING * 0.6 * Math.pow(light, 1.6) * (bright ? 1 : 0.34);
      if (r > 0.45) dots.push({ hx: px, hy: py, x: px, y: py, vx: 0, vy: 0, r, bright });
    }
  }
  return dots;
}

export function DotPhoto() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let pointer = { x: -999, y: -999 };
    let raf = 0;

    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      let moving = false;
      for (const p of dots) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < PUSH && dist > 0) {
          const force = (1 - dist / PUSH) * 4;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
        p.vx = (p.vx + (p.hx - p.x) * 0.06) * 0.82;
        p.vy = (p.vy + (p.hy - p.y) * 0.06) * 0.82;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.05) moving = true;
      }
      ctx.fillStyle = "#fbf3ef";
      for (const bright of [false, true]) {
        ctx.globalAlpha = bright ? 1 : 0.5;
        ctx.beginPath();
        for (const p of dots) {
          if (p.bright !== bright) continue;
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      raf = moving ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const move = (e: PointerEvent) => {
      if (still) return;
      // The canvas is letterboxed by object-contain, so map through the fit.
      const box = canvas.getBoundingClientRect();
      const scale = Math.min(box.width / W, box.height / H);
      pointer = {
        x: (e.clientX - box.left - (box.width - W * scale) / 2) / scale,
        y: (e.clientY - box.top - (box.height - H * scale) / 2) / scale,
      };
      kick();
    };
    const leave = () => {
      pointer = { x: -999, y: -999 };
      kick();
    };

    const img = new Image();
    img.onload = () => {
      dots = buildDots(img);
      kick();
    };
    img.src = SRC;

    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    const ends = ["pointerleave", "pointerup", "pointercancel"] as const;
    ends.forEach((type) => canvas.addEventListener(type, leave));

    return () => {
      img.onload = null;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      ends.forEach((type) => canvas.removeEventListener(type, leave));
    };
  }, []);

  return (
    <canvas
      ref={ref}
      width={W}
      height={H}
      role="img"
      aria-label="A karate match drawn in dots"
      className="mx-auto block aspect-[72/86] max-h-[60vh] w-full touch-pan-y object-contain md:max-h-[88vh]"
    />
  );
}
