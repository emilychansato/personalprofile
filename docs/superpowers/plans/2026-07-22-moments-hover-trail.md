# Moments Card Hover Trail Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the static photo fan in `MomentsPreviewCard` with an italic "moments" wordmark, and add a cursor-following photo trail that plays over it on hover.

**Architecture:** Port the user-supplied React Bits `ImageTrail` (gsap-based) into `components/ui/ImageTrail.tsx` + `.module.css`, refactored so the 8 variants share one pointer-tracking/render-loop base class (`TrailEngineBase`) and override only their `showNextImage()` tween — the reference duplicates that boilerplate 8×, which we don't need to. Photos come from an evenly-sampled slice of `public/photos`, computed server-side in `app/page.tsx` and threaded down through `WorldsPreview` → `MomentsPreviewCard` → `ImageTrail`.

**Tech Stack:** Next.js (App Router), React, TypeScript, gsap (already a dependency), CSS Modules (existing repo convention — see `components/ui/Masonry.module.css` etc).

## Global Constraints

- No test runner exists in this repo (`package.json` has no `test` script; no vitest/jest/playwright config) — verification steps use `npx tsc --noEmit`, `npx eslint`, and a dev-server render check instead of unit tests, matching how the previous `MomentsPreviewCard` task in this session was verified.
- CSS Modules hash class names at build time (`ComponentName_localName__hash`), so the reference's `container.querySelectorAll('.content__img')` class-selector lookups will NOT match — DOM refs must be collected directly in React instead of queried by class string.
- Trail must not intercept clicks on the card's `<Link>` — `.content__img` gets `pointer-events: none` in the module CSS (the supplied reference CSS omits this; it's a required correction, not present in the original).
- Only mount the trail when `matchMedia('(hover: hover)').matches` is true and `matchMedia('(prefers-reduced-motion: reduce)').matches` is false.
- Default variant: `1` (clean fade), per user's current pick — must stay a one-line prop change to try another variant.
- Photo pool: 10 photos, evenly sampled from `public/photos`, server-side, no hardcoded filenames.

---

### Task 1: Port the ImageTrail engine + component

**Files:**
- Create: `components/ui/ImageTrail.tsx`
- Create: `components/ui/ImageTrail.module.css`

**Interfaces:**
- Produces: `ImageTrail` React component, props `{ items: string[]; variant?: number; className?: string }`. Exported as default and named `ImageTrail`.

- [ ] **Step 1: Write `ImageTrail.module.css`**

```css
.content {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: visible;
}

.contentImg {
  width: 108px;
  aspect-ratio: 0.8;
  border-radius: 6px;
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  overflow: hidden;
  pointer-events: none;
  will-change: transform, filter, opacity;
  box-shadow: 0 1px 2px hsl(var(--shadow-color) / 0.15), 0 12px 24px -10px hsl(var(--shadow-color) / 0.4);
  border: 4px solid var(--surface);
  background: var(--background-alt);
}

.contentImgInner {
  background-position: 50% 50%;
  width: 100%;
  height: 100%;
  background-size: cover;
  position: absolute;
  inset: 0;
}
```

- [ ] **Step 2: Write `ImageTrail.tsx`**

```tsx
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

// Shared pointer-tracking + render loop for every variant below — the
// React Bits reference duplicates this ~40-line block in all 8 variant
// classes; only `showNextImage()` actually differs between them.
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

  constructor(container: HTMLDivElement, images: TrailImage[]) {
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
      this.frameId = requestAnimationFrame(() => this.render());
      container.removeEventListener("mousemove", this.handleInit);
      container.removeEventListener("touchmove", this.handleInit);
    };

    container.addEventListener("mousemove", this.handleMove);
    container.addEventListener("touchmove", this.handleMove);
    container.addEventListener("mousemove", this.handleInit);
    container.addEventListener("touchmove", this.handleInit);
  }

  private render(): void {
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
    this.frameId = requestAnimationFrame(() => this.render());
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
// in the supplied reference.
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

const variantMap: Record<number, new (container: HTMLDivElement, images: TrailImage[]) => TrailEngineBase> = {
  1: TrailVariant1,
};

interface ImageTrailProps {
  items: string[];
  variant?: number;
  className?: string;
}

export function ImageTrail({ items, variant = 1, className }: ImageTrailProps) {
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
    const engine = new EngineClass(container, images);

    const handleResize = () => {
      images.forEach((img) => {
        gsap.set(img.el, { opacity: 0, scale: 1, x: 0, y: 0 });
        img.rect = img.el.getBoundingClientRect();
      });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      engine.destroy();
    };
  }, [items, variant]);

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
            style={{ backgroundImage: `url(${src})` }}
          />
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Type-check and lint**

Run: `npx tsc --noEmit`
Expected: no errors mentioning `ImageTrail.tsx`

Run: `npx eslint components/ui/ImageTrail.tsx`
Expected: no errors

- [ ] **Step 4: Commit**

```bash
git add components/ui/ImageTrail.tsx components/ui/ImageTrail.module.css
git commit -m "Add ImageTrail hover component (variant 1, ported from React Bits reference)"
```

---

### Task 2: Sample a photo pool server-side and thread it through props

**Files:**
- Modify: `app/page.tsx`
- Modify: `components/sections/WorldsPreview.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: `WorldsPreview` prop `momentsTrailPhotos: string[]` (10 items, `/photos/...` paths), passed to `MomentsPreviewCard` in Task 3.

- [ ] **Step 1: Add photo listing + sampling to `app/page.tsx`**

Replace the existing `getMomentsPhotoCount` function (it currently only returns a count) with one that returns the full filtered file list, then derive both the count and an evenly-sampled subset from it:

```tsx
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

// Same source of truth /moments itself reads from, so the homepage teaser
// (count + trail sample) never drifts from the real archive.
function getMomentsPhotoFiles(): string[] {
  const dir = path.join(process.cwd(), "public", "photos");
  return readdirSync(dir)
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort();
}

// Evenly spaced indices across the archive rather than the first N, so the
// hover trail isn't just whatever sorts first alphabetically.
function sampleEvenly<T>(items: T[], count: number): T[] {
  if (items.length <= count) return items;
  const step = items.length / count;
  return Array.from({ length: count }, (_, i) => items[Math.floor(i * step)]);
}
```

Update the `Home` component:

```tsx
export default function Home() {
  const momentsPhotoFiles = getMomentsPhotoFiles();
  const momentsPhotoCount = momentsPhotoFiles.length;
  const momentsTrailPhotos = sampleEvenly(momentsPhotoFiles, 10).map((file) => `/photos/${file}`);

  return (
    <>
      <Hero />
      <Statement />
      <WorldsPreview momentsPhotoCount={momentsPhotoCount} momentsTrailPhotos={momentsTrailPhotos} />
      <Contact />
    </>
  );
}
```

- [ ] **Step 2: Thread the prop through `WorldsPreview.tsx`**

```tsx
interface WorldsPreviewProps {
  momentsPhotoCount: number;
  momentsTrailPhotos: string[];
}

export function WorldsPreview({ momentsPhotoCount, momentsTrailPhotos }: WorldsPreviewProps) {
  // ...unchanged JSX above...
  // MomentsPreviewCard call becomes:
  <MomentsPreviewCard photoCount={momentsPhotoCount} trailPhotos={momentsTrailPhotos} />
  // ...unchanged JSX below...
}
```

- [ ] **Step 3: Type-check**

Run: `npx tsc --noEmit`
Expected: errors ONLY in `MomentsPreviewCard.tsx` (missing `trailPhotos` prop) — resolved in Task 3.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx components/sections/WorldsPreview.tsx
git commit -m "Sample an evenly-spaced photo pool server-side for the moments trail"
```

---

### Task 3: Redesign MomentsPreviewCard — remove photo fan, add wordmark + hover trail

**Files:**
- Modify: `components/sections/MomentsPreviewCard.tsx`

**Interfaces:**
- Consumes: `ImageTrail` from Task 1 (`{ items: string[]; variant？: number; className？: string }`), `momentsTrailPhotos` from Task 2.
- Produces: `MomentsPreviewCard` prop shape `{ photoCount: number; trailPhotos: string[] }`.

- [ ] **Step 1: Rewrite the component**

```tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { momentsPreview } from "@/data/worlds";
import { ImageTrail } from "@/components/ui/ImageTrail";

interface MomentsPreviewCardProps {
  photoCount: number;
  trailPhotos: string[];
}

// A launching card for the Moments archive, sitting alongside the six
// worlds. At rest it's pure typography — an oversized italic "moments"
// wordmark, the same watermark motif used behind the /moments page's own
// hero — and on hover a trail of real photos drifts across it, hinting at
// what's actually in the archive before you click through.
export function MomentsPreviewCard({ photoCount, trailPhotos }: MomentsPreviewCardProps) {
  const [trailEnabled, setTrailEnabled] = useState(false);

  useEffect(() => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTrailEnabled(hoverCapable && !reducedMotion);
  }, []);

  return (
    <Link
      href="/moments"
      className="group bg-surface shadow-premium hover:shadow-premium-lg relative block overflow-hidden rounded-lg border border-border-subtle px-8 pt-9 transition-shadow duration-300 sm:px-11 sm:pt-10"
    >
      <span className="chip font-caption text-[11px]">{momentsPreview.kicker}</span>
      <h3 className="font-serif mt-3 text-3xl text-foreground italic sm:text-4xl">
        {momentsPreview.label.toLowerCase()}
      </h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-foreground-muted">
        {momentsPreview.summary}
      </p>

      <div className="relative mt-6 h-[180px] sm:h-[220px]">
        <span
          aria-hidden
          className="font-serif pointer-events-none absolute -bottom-6 left-1/2 w-full -translate-x-1/2 rotate-[-3deg] text-center text-[5.5rem] leading-none text-primary/[0.07] italic select-none sm:text-[7.5rem]"
        >
          {momentsPreview.label}
        </span>
        {trailEnabled && <ImageTrail items={trailPhotos} variant={1} className="absolute inset-0" />}
      </div>

      <div className="relative flex items-center justify-between border-t border-border-subtle py-4">
        <span className="font-caption text-[11px] text-foreground-subtle">
          {photoCount} photos, off the record
        </span>
        <span className="bg-primary text-primary-foreground flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:scale-[1.08]">
          <ArrowRight size={18} />
        </span>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit`
Expected: no errors

Run: `npx eslint components/sections/MomentsPreviewCard.tsx`
Expected: no errors

- [ ] **Step 3: Visual check on the running dev server**

Run: `curl -s http://localhost:3000/ | grep -o "moments"` (dev server already running per this session)
Expected: output includes matches (confirms the card still renders text content)

Then manually hover the card in a browser at `http://localhost:3000/#worlds` and confirm:
- No static photo fan is visible at rest — only the oversized italic "moments" watermark.
- Moving the cursor over the card spawns fading photo thumbnails that follow it.
- Clicking anywhere on the card (not just the arrow) still navigates to `/moments`.

- [ ] **Step 4: Commit**

```bash
git add components/sections/MomentsPreviewCard.tsx
git commit -m "Replace moments card photo fan with wordmark + hover photo trail"
```

## Self-Review Notes

- **Spec coverage:** wordmark layout (Task 3), hover trail via ported ImageTrail (Task 1+3), evenly-sampled photo pool (Task 2), hover-capable + reduced-motion guards (Task 3), pointer-events fix vs. reference (Task 1 CSS), variant-1 default with one-line swap (Task 1 `variantMap`) — all covered.
- **Type consistency:** `MomentsPreviewCard` prop names (`photoCount`, `trailPhotos`) match what `WorldsPreview` passes in Task 2 Step 2 and what `ImageTrail` consumes (`items`, `variant`, `className`) in Task 1.
- **Deviation from spec documented inline:** only variant 1 is implemented in `variantMap` for this pass (not all 8) — porting all 8 today is significant additional surface with no immediate use; the `TrailEngineBase` architecture makes adding variants 2–8 later (when the user wants to compare) a matter of adding one `showNextImage()` subclass each, not restructuring. Flagged to the user before execution.
