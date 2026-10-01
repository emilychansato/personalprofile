import { Reveal } from "@/public/animations/Reveal";

// Karate used to sit behind the site passcode; now that it's public (and
// its takeaways are still literal placeholder text in data/worlds.ts), a
// quiet heads-up here is the honest stand-in for the gate it used to have
// -- same sticky-note/archive-object language as the rest of the site
// (FirstDayBadge, KarateIndexTabs) rather than a plain banner.
export function KarateEditingNote() {
  return (
    <div className="mx-auto max-w-4xl px-6 sm:px-8">
      <Reveal delay={0.15}>
        <div className="-mt-6 mb-4 flex justify-center sm:-mt-10">
          <div className="-rotate-1 border border-[#c9b06a]/60 bg-[#f6f1e2] px-5 py-2 shadow-[0_8px_16px_-10px_rgba(0,0,0,0.3)]">
            <span className="font-caption text-[10px] tracking-wide text-[#6e5a3c] uppercase">
              Note: this page is still being edited, more to come soon
            </span>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
