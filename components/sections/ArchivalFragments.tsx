"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/public/animations/Reveal";
import { ImageRain } from "@/components/ui/ImageRain";
import ShinyText from "@/components/ui/ShinyText";
import { useTilt } from "@/hooks/useTilt";
import { cn } from "@/lib/utils";

// Wraps a corkboard card in a cursor-reactive 3D tilt — separate from the
// card's own hover-wiggle CSS animation (which still rotates the inner div
// around its resting angle on hover). This outer wrapper only ever adds a
// perspective rotateX/rotateY, so it can't fight the inner transform.
function CorkboardTilt({ children }: { children: React.ReactNode }) {
  const { ref, rotateX, rotateY, handlePointerMove, handlePointerLeave } = useTilt(6);
  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
    >
      {children}
    </motion.div>
  );
}

const DACHSHUND_IMAGES = [
  "/animations/dachshund/dachshund.png",
  { src: "/animations/dachshund/dachshund 2.png", scale: 1.15 },
  "/animations/dachshund/dachshund 3.png",
];

// Corkboard of small personal notes, adapted from the Stitch homepage
// mockup's "Archival Fragments" section (references/stitch-home-v1).
// Per Emily: use the mockup's placeholder text for now (Little Joys, Quick
// Intel, Future Wishes) — she'll swap in her own real answers later — with
// one real substitution already in: the "Current fav song" card. Two
// aesthetic quote images and four corkboard pin/clip decorations (also
// supplied by Emily) are layered on top for the scrapbook feel.
//
// Each card carries the mockup's own hover-wiggle interaction (wobbles
// around its resting tilt on hover — see .hover-wiggle/@keyframes wiggle in
// globals.css) via an inline --orig-rotation matching its Tailwind rotate
// class, and each pinned decoration gets the mockup's .float-element
// ambient bob.
//
// Cards are interleaved (not grouped by type) and given uneven top margins
// on purpose — a real corkboard/poster collage doesn't line things up in a
// tidy row, and the two quote images specifically shouldn't sit side by
// side.
const LITTLE_JOYS = ["Seeing little kids with glasses", "A perfect watermelon", "Long car / airplane rides with a good playlist"];

// Emily wanted this less resume-y and more "get to know me" like Little
// Joys/Future Wishes, but didn't have specific answers yet — these are
// fun-prompt categories (bracketed, same convention as the site's other
// placeholders) for her to fill in, not invented facts about her.
const QUICK_INTEL = [
  "Fav hobby: Traveling",
  "Most-used emoji: 😭 🕺 😋",
  "Mint chocolate chip does not taste like toothpaste.",
];

const DACHSHUND_WISH = "A long-haired dachshund bestfriend";
const FUTURE_WISHES = [DACHSHUND_WISH, "Cheaper yogurt", "Unlimited Barebell cookies and cream"];

export function ArchivalFragments() {
  // Clicking the dachshund wish rains her three real dachshund photos down
  // the screen with actual physics (Matter.js) — bumping this counter is
  // what tells ImageRain to spawn a new batch; see components/ui/ImageRain
  // for the engine/canvas setup itself.
  const [dachshundTrigger, setDachshundTrigger] = useState(0);

  // Click-to-play on Miffy — a real <audio> element (hidden, no visible
  // player), same approach as the franceszhao.ca/about reference Emily
  // pointed to. Spotify's iframe embed was tried first but doesn't
  // reliably autoplay (cross-origin iframes largely ignore the calling
  // page's user-gesture context), so this is a locally-hosted ~25s clip
  // instead — audio autoplay IS reliably allowed here specifically because
  // play() is called directly from within the click handler.
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // The "Click to play" hint is a pure CSS group-hover tooltip, which
  // touch devices can't trigger at all — there's no hover state, so mobile
  // visitors had zero indication Miffy was clickable. On touch devices only,
  // auto-reveal the hint 2s after the button actually scrolls into view,
  // then fade it back out after a few seconds rather than leaving it
  // permanently on screen.
  const [showMobileHint, setShowMobileHint] = useState(false);
  const miffyButtonRef = useRef<HTMLButtonElement>(null);

  // Same touch-device reveal pattern as Miffy's "Click to play" hint —
  // group-hover tooltips are invisible on touch (no hover state), so this
  // one also needs its own auto-reveal-then-fade on an IntersectionObserver.
  const [showDachshundHint, setShowDachshundHint] = useState(false);
  const dachshundButtonRef = useRef<HTMLButtonElement>(null);

  // Was a one-shot reveal -- flash once, 2s after scrolling into view, then
  // observer.disconnect() so it could never fire again. Scroll past it
  // faster than that 2s window (easy to do on a phone) and it was gone for
  // good, with nothing left to indicate the button was tappable at all. Now
  // repeats on an interval the whole time it's on screen, and pauses (rather
  // than permanently stopping) once it scrolls out of view.
  useEffect(() => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    if (hoverCapable) return;

    const button = miffyButtonRef.current;
    if (!button) return;

    let revealTimeout: ReturnType<typeof setTimeout> | undefined;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;
    let flashInterval: ReturnType<typeof setInterval> | undefined;

    const flashOnce = () => {
      setShowMobileHint(true);
      hideTimeout = setTimeout(() => setShowMobileHint(false), 1800);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealTimeout = setTimeout(() => {
            flashOnce();
            flashInterval = setInterval(flashOnce, 4000);
          }, 2000);
        } else {
          clearTimeout(revealTimeout);
          clearTimeout(hideTimeout);
          clearInterval(flashInterval);
          setShowMobileHint(false);
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(button);

    return () => {
      observer.disconnect();
      clearTimeout(revealTimeout);
      clearTimeout(hideTimeout);
      clearInterval(flashInterval);
    };
  }, []);

  useEffect(() => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    if (hoverCapable) return;

    const button = dachshundButtonRef.current;
    if (!button) return;

    let revealTimeout: ReturnType<typeof setTimeout> | undefined;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;
    let flashInterval: ReturnType<typeof setInterval> | undefined;

    const flashOnce = () => {
      setShowDachshundHint(true);
      hideTimeout = setTimeout(() => setShowDachshundHint(false), 1800);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealTimeout = setTimeout(() => {
            flashOnce();
            flashInterval = setInterval(flashOnce, 4000);
          }, 2000);
        } else {
          clearTimeout(revealTimeout);
          clearTimeout(hideTimeout);
          clearInterval(flashInterval);
          setShowDachshundHint(false);
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(button);

    return () => {
      observer.disconnect();
      clearTimeout(revealTimeout);
      clearTimeout(hideTimeout);
      clearInterval(flashInterval);
    };
  }, []);

  const toggleSong = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="archival-fragments" className="scroll-mt-20 border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <h2 className="font-caption text-xs tracking-[0.4em] text-foreground-muted uppercase">
              Archival Fragments
            </h2>
            <span className="h-px flex-grow bg-border-subtle" />
            <span className="font-caption text-[10px] text-foreground-subtle opacity-60">Box_ref: misc_04</span>
          </div>
        </Reveal>

        {/* Card widths get a smaller mobile size below (was one fixed width
            per card, wide enough that flex-wrap only ever fit one per row
            on a phone) so two land side by side instead of one long
            vertical column -- the existing uneven top-margin and rotation
            per card already gives the "not a tidy grid" diagonal feel once
            paired up. */}
        <div className="mt-20 flex flex-wrap items-start justify-center gap-x-4 gap-y-10 sm:gap-x-14 sm:gap-y-16">
          <Reveal delay={0.05}>
            <CorkboardTilt>
              <div
                className="noise shadow-premium hover-wiggle relative w-36 -rotate-2 cursor-pointer border border-border-subtle bg-surface p-4 sm:w-60 sm:p-6"
                style={{ "--orig-rotation": "-2deg" } as React.CSSProperties}
              >
                {/* Wooden pushpin (references/stitch-home-v1/layout/pin3.png) */}
                <div className="float-element absolute -top-8 left-1/2 h-12 w-12 -translate-x-1/2 -rotate-6">
                  <Image src="/homepage/pin-pushpin.png" alt="" aria-hidden fill sizes="48px" className="object-contain" />
                </div>
                <h3 className="font-caption border-b border-primary/20 pb-2 text-[10px] tracking-widest text-primary uppercase">
                  Little joys // log
                </h3>
                <ul className="font-mono mt-4 space-y-2 text-sm text-foreground-muted">
                  {LITTLE_JOYS.map((joy) => (
                    <li key={joy}>• {joy}</li>
                  ))}
                </ul>
              </div>
            </CorkboardTilt>
          </Reveal>

          {/* Quote image 1 — moved up here so it isn't next to quote image 2. */}
          <Reveal delay={0.1}>
            <CorkboardTilt>
              <div
                className="shadow-premium-lg hover-wiggle relative mt-10 w-32 rotate-3 cursor-pointer bg-white p-2 pb-3 sm:mt-16 sm:w-44 sm:pb-4"
                style={{ "--orig-rotation": "3deg" } as React.CSSProperties}
              >
                <div className="float-element absolute -top-7 left-1/2 h-14 w-14 -translate-x-1/2 -rotate-3">
                  <Image src="/homepage/pin-clip.png" alt="" aria-hidden fill sizes="56px" className="object-contain" />
                </div>
                <div className="relative aspect-[736/910] w-full overflow-hidden">
                  <Image
                    src="/homepage/quote-card-1.jpg"
                    alt="&ldquo;If not now, when?&rdquo; (a printed quote card)"
                    fill
                    sizes="176px"
                    className="object-cover"
                  />
                </div>
              </div>
            </CorkboardTilt>
          </Reveal>

          <Reveal delay={0.15}>
            <CorkboardTilt>
              <div
                className="noise shadow-premium hover-wiggle relative mt-6 w-36 rotate-3 cursor-pointer bg-manila p-3 sm:w-48 sm:p-5"
                style={{ "--orig-rotation": "3deg" } as React.CSSProperties}
              >
                {/* Paperclip (references/stitch-home-v1/layout/pin2.png),
                    clipped onto the top edge like a real note. */}
                <div className="float-element absolute -top-6 -right-3 h-14 w-14 rotate-45">
                  <Image
                    src="/homepage/pin-paperclip.png"
                    alt=""
                    aria-hidden
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <h3 className="font-caption text-[10px] font-bold uppercase">Quick intel</h3>
                <div className="font-mono mt-3 space-y-2 text-xs text-foreground italic">
                  {QUICK_INTEL.map((fact) => (
                    <p key={fact}>· {fact}</p>
                  ))}
                </div>
              </div>
            </CorkboardTilt>
          </Reveal>

          <Reveal delay={0.2}>
            {/* "Current fav song" — the real album art ("transfoorm.jpg")
                as the base image (no widget frame), Miffy tucked on the
                top-right corner of the image itself (not overlapping the
                heading above), and the vinyl record hanging off the
                bottom-left corner. Heading sits above, song credit below —
                split instead of one combined note. */}
            <CorkboardTilt>
            <div
              // Was mt-8 at every width -- nearly level with Quick Intel's
              // mt-6 in the two-per-row mobile layout, so this card's Miffy
              // image (which extends above via an absolute -top-6 offset)
              // was overlapping into Quick Intel next to it. Staggered
              // further down on mobile only; sm:mt-8 keeps the original
              // desktop offset.
              className="hover-wiggle mt-20 w-40 -rotate-1 cursor-pointer sm:mt-8 sm:w-56"
              style={{ "--orig-rotation": "-1deg" } as React.CSSProperties}
            >
              <span className="font-caption mb-2 block text-center text-[10px] font-bold tracking-widest text-primary uppercase">
                Current fav song
              </span>

              <div className="relative">
                {/* Bigger and hangs off further than before, but the top
                    offset stays modest so it doesn't creep back up into
                    the "Current fav song" heading above. Now interactive:
                    hover shows a tooltip (pure CSS group-hover, same
                    pattern as the lock icon's hover caption elsewhere on
                    the site), click starts/stops the hidden audio clip. */}
                <button
                  ref={miffyButtonRef}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSong();
                  }}
                  aria-label={isPlaying ? "Pause Transform by Daniel Caesar" : "Play Transform by Daniel Caesar"}
                  aria-pressed={isPlaying}
                  className="group float-element absolute -top-6 -right-10 z-20 h-32 w-32 rotate-12 cursor-pointer"
                >
                  <Image
                    src="/homepage/miffy-headphones.png"
                    alt=""
                    aria-hidden
                    fill
                    sizes="128px"
                    className="object-contain drop-shadow-md"
                  />
                  <span
                    className={cn(
                      "font-caption pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-sm bg-foreground px-2 py-1 text-[9px] whitespace-nowrap text-background shadow-lg transition-opacity duration-200 group-hover:opacity-100",
                      showMobileHint ? "opacity-100" : "opacity-0"
                    )}
                  >
                    {isPlaying ? "Click to pause" : "Click to play"}
                  </span>
                </button>

                <div className="shadow-premium-lg relative aspect-square w-full overflow-hidden">
                  <Image
                    src="/homepage/transform-album-art.jpg"
                    alt="Transform: Daniel Caesar (album art)"
                    fill
                    sizes="224px"
                    className="object-cover"
                  />
                </div>

                {/* Spinning vinyl — animate-vinyl-spin (3s linear infinite,
                    defined in globals.css) instead of Tailwind's built-in
                    animate-spin, which is a fast 1s loading-spinner speed.
                    No static rotate class here on purpose: a "to: 360deg"
                    keyframe animates from whatever transform is already on
                    the element, so a static rotate would make it jump once
                    per loop instead of spinning seamlessly. Pulled further
                    left (not just down) so it clears the "Transform —
                    Daniel Caesar" caption below instead of covering it. */}
                <div className="absolute -bottom-5 -left-16 z-10 h-24 w-24 animate-vinyl-spin drop-shadow-lg">
                  <Image
                    src="/homepage/vinyl-record.png"
                    alt="A vinyl record"
                    fill
                    sizes="96px"
                    className="object-contain"
                  />
                </div>
              </div>

              <p className="font-mono mt-3 text-center text-[11px] text-foreground italic">
                Transform: Daniel Caesar
              </p>

              {/* Hidden — no visible player, just the click-to-play/pause
                  behavior on Miffy above. A ~25s clip (public/audio/
                  transform-daniel-caesar.mp3), not the full track. */}
              <audio
                ref={audioRef}
                src="/audio/transform-daniel-caesar.mp3"
                preload="none"
                onEnded={() => setIsPlaying(false)}
                className="hidden"
              />
            </div>
            </CorkboardTilt>
          </Reveal>

          {/* Quote image 2 — separated from quote image 1 by three other
              cards, with a very different tilt/margin so nothing reads as
              a matched pair. */}
          <Reveal delay={0.25}>
            <CorkboardTilt>
              <div
                className="shadow-premium-lg hover-wiggle relative mt-2 w-36 -rotate-2 cursor-pointer bg-white p-2 pb-3 sm:w-56"
                style={{ "--orig-rotation": "-2deg" } as React.CSSProperties}
              >
                <div className="float-element absolute -top-6 -left-5 h-12 w-12 rotate-[-20deg]">
                  <Image src="/homepage/pin-pushpin.png" alt="" aria-hidden fill sizes="48px" className="object-contain" />
                </div>
                <div className="relative aspect-[455/307] w-full overflow-hidden">
                  <Image
                    src="/homepage/quote-card-2.jpg"
                    alt="A postcard reading &ldquo;always find time for the things that make you feel happy to be alive&rdquo;"
                    fill
                    sizes="224px"
                    className="object-cover"
                  />
                </div>
              </div>
            </CorkboardTilt>
          </Reveal>

          <Reveal delay={0.3}>
            <CorkboardTilt>
            <div
              className="noise shadow-premium hover-wiggle relative mt-14 w-36 rotate-2 cursor-pointer border border-border-subtle bg-surface p-4 sm:w-56 sm:p-6"
              style={{ "--orig-rotation": "2deg" } as React.CSSProperties}
            >
              {/* Safety pin (references/stitch-home-v1/layout/pin4.png) */}
              <div className="float-element absolute -top-6 left-6 h-12 w-12 rotate-90">
                <Image
                  src="/homepage/pin-safetypin.png"
                  alt=""
                  aria-hidden
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-caption border-b border-primary/20 pb-2 text-[10px] tracking-widest text-primary uppercase">
                Future wishes // log
              </h3>
              <ul className="font-mono mt-4 space-y-2 text-[13px] text-foreground-muted">
                {FUTURE_WISHES.map((wish) =>
                  wish === DACHSHUND_WISH ? (
                    <li key={wish} className="relative">
                      <motion.button
                        ref={dachshundButtonRef}
                        type="button"
                        onClick={() => setDachshundTrigger((t) => t + 1)}
                        animate={{ scale: [1, 1.04, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                        className="group flex cursor-pointer gap-1 text-left"
                      >
                        <span className="shrink-0">-</span>
                        <ShinyText text={wish} color="#4f4446" shineColor="#f7c8d0" speed={2.5} spread={80} />
                        {/* Was -top-2 -translate-y-full -- floating a whole
                            line-height above the actual wish text, close
                            enough that people were aiming for the hint
                            label itself instead of the text underneath it.
                            bottom-full mb-1 sits it directly against the
                            text's own top edge with a small 4px gap instead
                            of a full line's worth of empty space to misjudge. */}
                        <span
                          className={cn(
                            "font-caption pointer-events-none absolute bottom-full left-6 mb-1 rounded-sm bg-foreground px-2 py-1 text-[9px] whitespace-nowrap text-background shadow-lg transition-opacity duration-200 group-hover:opacity-100",
                            showDachshundHint ? "opacity-100" : "opacity-0"
                          )}
                        >
                          Click for a surprise
                        </span>
                      </motion.button>
                    </li>
                  ) : (
                    <li key={wish}>- {wish}</li>
                  )
                )}
              </ul>
            </div>
            </CorkboardTilt>
          </Reveal>
        </div>
      </div>
      <ImageRain images={DACHSHUND_IMAGES} trigger={dachshundTrigger} spawnCount={32} />
    </section>
  );
}
