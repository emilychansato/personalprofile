"use client";

import { memo, useCallback, useEffect, useMemo, useRef } from "react";
import { useAnimate, type AnimationOptions } from "framer-motion";

// Adapted from an Origin UI Framer code component -- stripped the
// Framer-only plumbing (the property-panel `font`/`tag`/`transition` props,
// the __originkitPresetProps default-merging wrapper) and the color/hover
// props this project doesn't need (color is inherited from the surrounding
// text via `currentColor`, and this project only ever wants the "enter"
// trigger, not hover). What's kept is the actual mechanic: each character
// is a tiny 3D box (CardBox) that tumbles from its front face to a second
// face stacked behind it, staggered per character.
type RotateDirection = "top" | "right" | "bottom" | "left";

const HAS_SEGMENTER = typeof Intl !== "undefined" && "Segmenter" in Intl;

const splitIntoCharacters = (text: string): string[] => {
  if (HAS_SEGMENTER) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }
  return Array.from(text);
};

const SECOND_FACE_TRANSFORMS: Record<RotateDirection, string> = {
  top: "rotateX(-90deg) translateZ(0.5lh)",
  right: "rotateY(90deg) translateX(50%) rotateY(-90deg) translateX(-50%) rotateY(-90deg) translateX(50%)",
  bottom: "rotateX(90deg) translateZ(0.5lh)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg) translateX(50%) rotateY(-90deg) translateX(50%)",
};

const FRONT_FACE_TRANSFORMS: Record<RotateDirection, string> = {
  top: "translateZ(0.5lh)",
  bottom: "translateZ(0.5lh)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg)",
  right: "rotateY(-90deg) translateX(50%) rotateY(90deg)",
};

const CONTAINER_TRANSFORMS: Record<RotateDirection, string> = {
  top: "translateZ(-0.5lh) rotateX(0deg)",
  bottom: "translateZ(-0.5lh) rotateX(0deg)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg) rotateY(0deg)",
  right: "rotateY(90deg) translateX(50%) rotateY(-90deg) rotateY(0deg)",
};

const FLIPPED_TRANSFORMS: Record<RotateDirection, string> = {
  top: "translateZ(-0.5lh) rotateX(90deg)",
  bottom: "translateZ(-0.5lh) rotateX(-90deg)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg) rotateY(-90deg)",
  right: "rotateY(90deg) translateX(50%) rotateY(-90deg) rotateY(90deg)",
};

// Slower/heavier than the original preset (was damping 30 / stiffness 300 /
// mass 1, tuned for a quick UI-flourish flip) -- Emily wants this to read as
// an actual deliberate 3D tumble on the section heading, not a snap.
const DEFAULT_TRANSITION: AnimationOptions = { type: "spring", damping: 22, stiffness: 110, mass: 1.6 };

const CharBox = memo(({ char, rotateDirection }: { char: string; rotateDirection: RotateDirection }) => (
  <span
    className="text-3d-flip-char"
    style={{ display: "inline-block", transformStyle: "preserve-3d", transform: CONTAINER_TRANSFORMS[rotateDirection] }}
  >
    <span
      style={{
        position: "relative",
        display: "block",
        height: "1lh",
        backfaceVisibility: "hidden",
        transform: FRONT_FACE_TRANSFORMS[rotateDirection],
      }}
    >
      {char}
    </span>
    <span
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        display: "block",
        height: "1lh",
        backfaceVisibility: "hidden",
        transform: SECOND_FACE_TRANSFORMS[rotateDirection],
      }}
    >
      {char}
    </span>
  </span>
));
CharBox.displayName = "CharBox";

export function Text3DFlip({
  text,
  className,
  staggerDuration = 0.07,
  rotateDirection = "top",
  loop = false,
  loopIntervalMs = 3200,
}: {
  text: string;
  className?: string;
  staggerDuration?: number;
  rotateDirection?: RotateDirection;
  /** Replay the flip on a timer instead of once on mount -- for a section
   * heading that's always on screen (no natural "activate" moment to key a
   * remount off of), rather than one-shot content like a per-card title. */
  loop?: boolean;
  loopIntervalMs?: number;
}) {
  const isAnimatingRef = useRef(false);
  const isMountedRef = useRef(false);
  const [scope, animate] = useAnimate();

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      isAnimatingRef.current = false;
    };
  }, []);

  const words = useMemo(
    () =>
      text.split(" ").map((word, index, arr) => ({
        characters: splitIntoCharacters(word),
        needsSpace: index !== arr.length - 1,
      })),
    [text]
  );

  const charOffsets = useMemo(() => {
    const offsets = [0];
    for (const word of words) offsets.push(offsets[offsets.length - 1]! + word.characters.length);
    return offsets;
  }, [words]);

  const playAnimation = useCallback(async () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    try {
      const totalChars = words.reduce((sum, word) => sum + word.characters.length, 0);
      await animate(
        ".text-3d-flip-char",
        { transform: FLIPPED_TRANSFORMS[rotateDirection] },
        { ...DEFAULT_TRANSITION, delay: (index: number) => index * staggerDuration } as AnimationOptions
      );
      if (!isMountedRef.current) return;
      await animate(".text-3d-flip-char", { transform: CONTAINER_TRANSFORMS[rotateDirection] }, { duration: 0, delay: 0 });
    } finally {
      if (isMountedRef.current) isAnimatingRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- totalChars intentionally recomputed from words each call, not a dep
  }, [animate, words, rotateDirection, staggerDuration]);

  // Without `loop`: plays once, on mount -- the caller is expected to
  // remount this (e.g. via a `key`) whenever it wants the flip to replay.
  // With `loop`: keeps replaying on an interval -- playAnimation's own
  // isAnimatingRef guard means an interval tick during an in-flight flip is
  // just a no-op, not a stacked/overlapping animation.
  useEffect(() => {
    playAnimation();
    if (!loop) return;
    const id = setInterval(playAnimation, loopIntervalMs);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- playAnimation intentionally not tracked; re-running this on every text/word change would restart the interval mid-cycle
  }, [loop, loopIntervalMs]);

  return (
    <span
      ref={scope}
      aria-label={text}
      className={className}
      style={{ display: "inline-flex", flexWrap: "wrap", perspective: 800, perspectiveOrigin: "center center" }}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} aria-hidden style={{ display: "inline-flex", transformStyle: "preserve-3d" }}>
          {word.characters.map((char, charIndex) => (
            <CharBox key={charOffsets[wordIndex]! + charIndex} char={char} rotateDirection={rotateDirection} />
          ))}
          {word.needsSpace ? <span style={{ whiteSpace: "pre" }}> </span> : null}
        </span>
      ))}
    </span>
  );
}

export default Text3DFlip;
