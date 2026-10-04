import { BlurText } from "@/components/ui/BlurText";

// Real excerpt from the actual one-minute speech transcript (the thesis
// line it closes on), not invented copy.
//
// First version was a draggable scrub bar -- per feedback, dragging a
// handle to "unlock" five words read as busywork for something that
// doesn't need to be earned, and the words were visible through the dim
// state anyway, undercutting the reveal. Replaced with BlurText, the same
// word-by-word blur-in-on-scroll reveal already used elsewhere on the site
// (e.g. the Moments page intro), so this becomes a quiet transition rather
// than an interactive puzzle.
// Curly quotes baked directly into the string (not HTML entities) since
// this text is split on spaces by BlurText, not rendered as JSX markup.
const EXCERPT = "“The difference between an idea and success is the courage to act on it.”";

export function SpeechExcerpt() {
  return (
    <div className="mx-auto max-w-md px-6 text-center sm:px-8">
      <span className="font-caption text-[10px] text-primary uppercase">From the speech itself</span>
      <BlurText
        text={EXCERPT}
        className="font-signature mt-6 justify-center text-2xl leading-relaxed text-foreground italic sm:text-3xl"
        stepDuration={0.4}
        delay={90}
      />
    </div>
  );
}
