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
    <div className="mx-auto max-w-lg px-6 sm:px-8">
      <div className="relative border-l-2 border-primary bg-[#f2e8da] py-8 pr-6 pl-7 sm:py-10 sm:pr-10 sm:pl-9">
        {/* A large faint serif quotation mark, the same device PullQuote
            uses on the Creating case pages, instead of a bare floating
            sentence -- gives the excerpt a real object to sit inside. */}
        <span
          aria-hidden
          className="font-serif absolute -top-3 left-4 text-6xl leading-none text-primary/15 italic select-none sm:text-7xl"
        >
          &ldquo;
        </span>
        <span className="font-caption text-[10px] text-primary uppercase">From the speech itself</span>
        <BlurText
          text={EXCERPT}
          className="font-signature mt-5 text-2xl leading-relaxed text-foreground italic sm:text-3xl"
          stepDuration={0.4}
          delay={90}
        />
      </div>
    </div>
  );
}
