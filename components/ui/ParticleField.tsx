"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: "primary" | "accent";
  baseAlpha: number;
}

interface ParticleFieldProps {
  className?: string;
  density?: number;
}

export function ParticleField({ className, density = 0.00009 }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let frame = 0;
    let visible = true;

    const colors = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        primary: styles.getPropertyValue("--primary").trim() || "#db2777",
        accent: styles.getPropertyValue("--accent").trim() || "#f472b6",
      };
    };

    const createParticles = () => {
      const count = Math.min(70, Math.round(width * height * density));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        radius: Math.random() * 1.6 + 0.6,
        hue: Math.random() > 0.5 ? "primary" : "accent",
        baseAlpha: Math.random() * 0.35 + 0.15,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      createParticles();
    };

    const draw = () => {
      const { primary, accent } = colors();
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          p.x -= dx * 0.0018;
          p.y -= dy * 0.0018;
        }

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.hue === "primary" ? primary : accent;
        ctx.globalAlpha = p.baseAlpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!visible) return;
      frame = requestAnimationFrame(loop);
      draw();
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible && !prefersReducedMotion) {
        frame = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    if (prefersReducedMotion) {
      draw();
    } else {
      window.addEventListener("pointermove", handleMove);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [prefersReducedMotion, density]);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}
