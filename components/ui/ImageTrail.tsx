"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./ImageTrail.module.css";

interface Vec {
  x: number;
  y: number;
}

function lerp(a: number, b: number, n: number): number {
  return (1 - n) * a + n * b;
}

function getLocalPointerPos(e: MouseEvent | TouchEvent, rect: DOMRect): Vec {
  let clientX = 0;
  let clientY = 0;
  if ("touches" in e && e.touches.length > 0) {
    clientX = e.touches[0].clientX;
    clientY = e.touches[0].clientY;
  } else if ("clientX" in e) {
    clientX = e.clientX;
    clientY = e.clientY;
  }
  return { x: clientX - rect.left, y: clientY - rect.top };
}

function getDistance(a: Vec, b: Vec): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

class TrailImage {
  el: HTMLDivElement;
  inner: HTMLDivElement;
  rect: DOMRect;

  constructor(el: HTMLDivElement, inner: HTMLDivElement) {
    this.el = el;
    this.inner = inner;
    this.rect = el.getBoundingClientRect();
  }
}

// A synthetic "cursor" path for devices that can't hover — given elapsed
// milliseconds, returns where the simulated pointer should be, in the
// container's local coordinate space.
type AutoDriver = (elapsedMs: number) => Vec;

// A slow figure-8 (Lissajous 1:2) drift across the container — ambient
// rather than mechanical, so it reads as gentle motion, not a demo sweep.
function figureEightDriver(width: number, height: number, periodMs = 9000): AutoDriver {
  const cx = width / 2;
  const cy = height / 2;
  const ax = width * 0.32;
  const ay = height * 0.28;
  return (elapsedMs) => {
    const theta = (elapsedMs / periodMs) * Math.PI * 2;
    return {
      x: cx + ax * Math.sin(theta),
      y: cy + ay * Math.sin(theta * 2),
    };
  };
}

// Shared pointer-tracking + render loop for every variant — the React Bits
// reference duplicates this block in each of its 8 variant classes; only
// showNextImage() actually differs between them. Also drives an optional
// synthetic path (see AutoDriver) so hover-incapable devices still get the
// trail, simulating a moving cursor instead of waiting for one.
abstract class TrailEngineBase {
  container: HTMLDivElement;
  images: TrailImage[];
  imagesTotal: number;
  imgPosition = 0;
  zIndexVal = 1;
  activeImagesCount = 0;
  isIdle = true;
  threshold = 80;
  lerpFactor = 0.1;
  mousePos: Vec = { x: 0, y: 0 };
  lastMousePos: Vec = { x: 0, y: 0 };
  cacheMousePos: Vec = { x: 0, y: 0 };

  private frameId: number | null = null;
  private handleMove: (e: MouseEvent | TouchEvent) => void;
  private handleInit: (e: MouseEvent | TouchEvent) => void;
  private autoDriver: AutoDriver | null = null;
  private autoElapsed = 0;
  private lastFrameTime = 0;
  private paused = false;

  constructor(container: HTMLDivElement, images: TrailImage[], trackPointer: boolean) {
    this.container = container;
    this.images = images;
    this.imagesTotal = images.length;

    this.handleMove = (e) => {
      const rect = this.container.getBoundingClientRect();
      this.mousePos = getLocalPointerPos(e, rect);
    };
    this.handleInit = (e) => {
      const rect = this.container.getBoundingClientRect();
      this.mousePos = getLocalPointerPos(e, rect);
      this.cacheMousePos = { ...this.mousePos };
      this.frameId = requestAnimationFrame((t) => this.renderLoop(t));
      container.removeEventListener("mousemove", this.handleInit);
      container.removeEventListener("touchmove", this.handleInit);
    };

    if (trackPointer) {
      container.addEventListener("mousemove", this.handleMove);
      container.addEventListener("touchmove", this.handleMove);
      container.addEventListener("mousemove", this.handleInit);
      container.addEventListener("touchmove", this.handleInit);
    }
  }

  // Starts driving mousePos from a synthetic path instead of waiting for a
  // real pointer — used on devices that can't hover.
  startAuto(driver: AutoDriver): void {
    this.autoDriver = driver;
    this.mousePos = driver(0);
    this.cacheMousePos = { ...this.mousePos };
    this.lastMousePos = { ...this.mousePos };
    this.autoElapsed = 0;
    this.lastFrameTime = performance.now();
    this.paused = false;
    if (this.frameId === null) {
      this.frameId = requestAnimationFrame((t) => this.renderLoop(t));
    }
  }

  // Halts the render loop without tearing anything down — used when the
  // card scrolls out of view, so it isn't animating off-screen.
  pause(): void {
    this.paused = true;
  }

  resume(): void {
    if (!this.paused) return;
    this.paused = false;
    this.lastFrameTime = performance.now();
    if (this.frameId === null) {
      this.frameId = requestAnimationFrame((t) => this.renderLoop(t));
    }
  }

  private renderLoop(timestamp: number): void {
    if (this.paused) {
      this.frameId = null;
      return;
    }

    if (this.autoDriver) {
      const dt = timestamp - this.lastFrameTime;
      this.lastFrameTime = timestamp;
      this.autoElapsed += dt;
      this.mousePos = this.autoDriver(this.autoElapsed);
    }

    const distance = getDistance(this.mousePos, this.lastMousePos);
    this.cacheMousePos.x = lerp(this.cacheMousePos.x, this.mousePos.x, this.lerpFactor);
    this.cacheMousePos.y = lerp(this.cacheMousePos.y, this.mousePos.y, this.lerpFactor);

    if (distance > this.threshold) {
      this.showNextImage();
      this.lastMousePos = { ...this.mousePos };
    }
    if (this.isIdle && this.zIndexVal !== 1) {
      this.zIndexVal = 1;
    }
    this.frameId = requestAnimationFrame((t) => this.renderLoop(t));
  }

  protected nextImage(): TrailImage {
    ++this.zIndexVal;
    this.imgPosition = this.imgPosition < this.imagesTotal - 1 ? this.imgPosition + 1 : 0;
    return this.images[this.imgPosition];
  }

  protected onImageActivated(): void {
    this.activeImagesCount++;
    this.isIdle = false;
  }
  protected onImageDeactivated(): void {
    this.activeImagesCount--;
    if (this.activeImagesCount <= 0) this.isIdle = true;
  }

  abstract showNextImage(): void;

  destroy(): void {
    if (this.frameId !== null) cancelAnimationFrame(this.frameId);
    this.container.removeEventListener("mousemove", this.handleMove);
    this.container.removeEventListener("touchmove", this.handleMove);
    this.container.removeEventListener("mousemove", this.handleInit);
    this.container.removeEventListener("touchmove", this.handleInit);
    gsap.killTweensOf(this.images.map((img) => img.el));
  }
}

// Variant 1 — "clean fade": image appears at the cursor, eases toward it,
// then scales down and fades. Ported 1:1 from ImageTrailVariant1.showNextImage
// in the React Bits reference.
class TrailVariant1 extends TrailEngineBase {
  showNextImage(): void {
    const img = this.nextImage();
    gsap.killTweensOf(img.el);
    gsap
      .timeline({
        onStart: () => this.onImageActivated(),
        onComplete: () => this.onImageDeactivated(),
      })
      .fromTo(
        img.el,
        {
          opacity: 1,
          scale: 1,
          zIndex: this.zIndexVal,
          x: this.cacheMousePos.x - img.rect.width / 2,
          y: this.cacheMousePos.y - img.rect.height / 2,
        },
        {
          duration: 0.4,
          ease: "power1",
          x: this.mousePos.x - img.rect.width / 2,
          y: this.mousePos.y - img.rect.height / 2,
        },
        0
      )
      .to(img.el, { duration: 0.4, ease: "power3", opacity: 0, scale: 0.2 }, 0.4);
  }
}

const variantMap: Record<
  number,
  new (container: HTMLDivElement, images: TrailImage[], trackPointer: boolean) => TrailEngineBase
> = {
  1: TrailVariant1,
};

interface ImageTrailProps {
  items: string[];
  variant?: number;
  /** Device can't hover (touch) — simulate a drifting cursor instead of waiting for one. */
  autoplay?: boolean;
  className?: string;
}

export function ImageTrail({ items, variant = 1, autoplay = false, className }: ImageTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const outerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const images = items
      .map((_, i) => {
        const el = outerRefs.current[i];
        const inner = innerRefs.current[i];
        return el && inner ? new TrailImage(el, inner) : null;
      })
      .filter((img): img is TrailImage => img !== null);

    const EngineClass = variantMap[variant] ?? variantMap[1];
    const engine = new EngineClass(container, images, !autoplay);

    let observer: IntersectionObserver | undefined;
    let resizeObserver: ResizeObserver | undefined;
    if (autoplay) {
      const applyRect = (rect: DOMRectReadOnly | DOMRect) => {
        // threshold=80 (the hover-driven default) is tuned for a real cursor
        // moving across a large desktop viewport. On a small mobile card the
        // whole figure-8 path only spans a fraction of that distance, so a
        // fixed 80px threshold barely ever triggers near the curve's slow
        // turning points, then fires in a rapid burst through its fast
        // midsection -- reading as choppy/uneven rather than a smooth drift.
        // Scaling it to the container's own size keeps triggering paced
        // evenly regardless of how small the card is.
        engine.threshold = Math.min(rect.width, rect.height) * 0.18;
        engine.startAuto(figureEightDriver(rect.width, rect.height));
      };

      applyRect(container.getBoundingClientRect());

      // A plain one-time getBoundingClientRect() at mount can catch the
      // container mid-reflow -- e.g. before a webfont swap finishes resizing
      // its text, or while a parent Reveal/motion wrapper is still settling
      // its layout -- and the old window-resize listener below only reacts
      // to viewport WIDTH changes, never to the container's own size
      // changing for some other reason. That combination is what let the
      // drift silently end up using a stale/zero-ish size that only got
      // corrected once an actual window resize happened to fire, reading as
      // "sometimes it just doesn't show up, then starts working." A
      // ResizeObserver catches every real size change of the container
      // itself, whatever the cause.
      resizeObserver = new ResizeObserver(([entry]) => {
        if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
          applyRect(entry.contentRect);
        }
      });
      resizeObserver.observe(container);

      // Loops continuously while the card is on screen, pauses off-screen
      // so it isn't animating (and burning battery) somewhere unseen.
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            engine.resume();
          } else {
            engine.pause();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(container);
    }

    // Mobile browsers fire a "resize" event when the address bar
    // shows/hides on scroll -- only the viewport HEIGHT changes, never the
    // width. Resetting every trail image (opacity/scale/position) on each
    // of those was the actual cause of the choppy/glitchy look on mobile:
    // the figure-8 autoplay loop was getting reset mid-animation every time
    // the toolbar toggled. Only react to an actual width change.
    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      images.forEach((img) => {
        gsap.set(img.el, { opacity: 0, scale: 1, x: 0, y: 0 });
        img.rect = img.el.getBoundingClientRect();
      });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
      resizeObserver?.disconnect();
      engine.destroy();
    };
  }, [items, variant, autoplay]);

  return (
    <div ref={containerRef} className={`${styles.content} ${className ?? ""}`}>
      {items.map((src, i) => (
        <div
          key={src}
          ref={(el) => {
            outerRefs.current[i] = el;
          }}
          className={styles.contentImg}
        >
          <div
            ref={(el) => {
              innerRefs.current[i] = el;
            }}
            className={styles.contentImgInner}
            style={{ backgroundImage: `url("${src}")` }}
          />
        </div>
      ))}
    </div>
  );
}
