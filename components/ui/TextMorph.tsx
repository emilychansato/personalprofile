"use client";

import { useEffect, useId, useMemo } from "react";

// Adapted from an Origin UI Framer code component -- the Framer-specific
// bits (COMPONENT_DEFAULTS, @framerSupportedLayoutWidth annotations, the
// `font`-object/`tag` props meant for the Framer property panel) are gone;
// what's kept is the actual effect: an SVG goo filter (feColorMatrix +
// feComposite) makes each word's blur-in/blur-out overlap read as one word
// liquidly morphing into the next, rather than a plain crossfade.
function mapEaseToCSS(ease: string | number[]): string {
  if (Array.isArray(ease) && ease.length === 4) {
    return `cubic-bezier(${ease.join(",")})`;
  }
  switch (ease) {
    case "linear":
      return "linear";
    case "easeIn":
      return "ease-in";
    case "easeOut":
      return "ease-out";
    case "easeInOut":
      return "ease-in-out";
    default:
      return "ease-in-out";
  }
}

export function TextMorph({
  words,
  className,
  morphDuration = 0.9,
  holdDuration = 1.4,
  ease = "easeInOut",
}: {
  /** Words to cycle through, in order. */
  words: string[];
  className?: string;
  /** Seconds one word takes to morph into the next. */
  morphDuration?: number;
  /** Seconds a word stays fully visible before it starts morphing out. */
  holdDuration?: number;
  ease?: string | number[];
}) {
  const morph = Math.max(0.1, morphDuration);
  const hold = Math.max(0, holdDuration);
  const easeCSS = mapEaseToCSS(ease);

  const wordList = useMemo(() => words.map((w) => w.trim()).filter(Boolean), [words]);

  const rawId = useId();
  const safeId = rawId.replace(/[:]/g, "");
  const filterId = `tm-goo-${safeId}`;
  const animName = `tm-rot-${safeId}`;

  const count = Math.max(1, wordList.length);
  const slot = morph + hold;
  const cycle = slot * count;
  const pct = (s: number) => Math.min(100, (s / cycle) * 100).toFixed(4);
  const mIn = pct(morph);
  const mHold = pct(morph + hold);
  const mOut = pct(2 * morph + hold);

  const keyframes = `
@keyframes ${animName} {
  0% { opacity: 0; filter: blur(20px); transform: translate(-50%, -50%) scale(0.8); }
  ${mIn}% { opacity: 1; filter: blur(0px); transform: translate(-50%, -50%) scale(1); }
  ${mHold}% { opacity: 1; filter: blur(0px); transform: translate(-50%, -50%) scale(1); }
  ${mOut}%, 100% { opacity: 0; filter: blur(20px); transform: translate(-50%, -50%) scale(1.2); }
}
`;

  const longest = wordList.reduce((acc, w) => (w.length > acc.length ? w : acc), "");

  // Injected into document.head imperatively rather than rendered as a
  // <style> tag in the JSX tree -- <style> (and the <div>s this used to
  // render) aren't valid "phrasing content," so nesting this inside a <p>
  // or <h2> (both of which only allow phrasing content) produced invalid
  // HTML the browser silently restructured, causing a hydration mismatch.
  // Everything below is <span>-based specifically so this stays safe to
  // nest inside any heading/paragraph.
  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = keyframes;
    document.head.appendChild(styleEl);
    return () => {
      document.head.removeChild(styleEl);
    };
  }, [keyframes]);

  return (
    <span className={className} style={{ position: "relative", display: "inline-flex", overflow: "hidden" }}>
      <svg style={{ position: "absolute", width: 0, height: 0 }} aria-hidden>
        <defs>
          {/* Default filter region (objectBoundingBox, -10%..110%) is too
              tight for a blur(20px)-scale(1.2) goo effect -- content pushed
              outside it gets hard-clipped, not just faded, which showed up
              as the whole word vanishing for a beat mid-morph instead of
              blurring through. A generous explicit region fixes that. */}
          <filter id={filterId} x="-100%" y="-100%" width="300%" height="300%">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <span
        style={{
          position: "relative",
          filter: `url(#${filterId})`,
          display: "inline-flex",
          lineHeight: 1.2,
        }}
      >
        {/* Width anchor: the longest word reserves space so nothing else on
            the page shifts as shorter/longer words cycle through. */}
        <span style={{ visibility: "hidden", whiteSpace: "nowrap" }}>{longest || " "}</span>

        {wordList.map((word, i) => (
          <span
            key={`${word}-${i}`}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              opacity: 0,
              whiteSpace: "nowrap",
              animation: `${animName} ${cycle}s ${(slot * i).toFixed(3)}s infinite ${easeCSS}`,
              willChange: "opacity, filter, transform",
            }}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}

export default TextMorph;
