import Link from "next/link";

// Adapted from ReactBits' "Glare Hover" (a diagonal light-sweep overlay) --
// simplified to a pure CSS group-hover transform instead of GlareHover's
// manual DOM-ref/mouseenter approach, so it stays a plain server-renderable
// Link with no client-side state. Reads as a light passing over glass or a
// glossy photograph, distinct from both VisitSiteButton's pulsing ping ring
// and expanding-cards.tsx's comet-border "Dive deeper" pill -- no motion
// dependency, no repeated effect already used elsewhere on the site.
export function ReadFullCaseButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="group/case relative inline-flex items-center gap-1.5 overflow-hidden border border-border-strong px-4 py-2 font-caption text-[10px] tracking-wide text-foreground-subtle uppercase transition-colors duration-300 hover:border-primary hover:text-primary"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-[150%] bg-[linear-gradient(115deg,transparent_40%,rgba(89,13,42,0.35)_50%,transparent_60%)] transition-transform duration-700 ease-out group-hover/case:translate-x-[150%]"
      />
      <span className="relative z-10">Read the full case</span>
      <span
        aria-hidden
        className="relative z-10 transition-transform duration-300 ease-out group-hover/case:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
