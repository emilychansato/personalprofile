"use client";

import { Reveal } from "@/public/animations/Reveal";

// A single static entry, adapted from the Stitch homepage mockup's "Weekly
// Dispatch" section (references/stitch-home-v1) — per Emily's call, a
// one-off rather than a real recurring feature (that would need an actual
// content pipeline this site doesn't have yet). Text is the mockup's
// placeholder copy, pending her real edit; the big decorative vintage-
// camera photo montage from the mockup is dropped since there's no real
// photo behind it.
export function WeeklyDispatch() {
  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-6">
            <h2 className="font-caption text-xs tracking-[0.4em] text-foreground-muted uppercase">Weekly Dispatch</h2>
            <span className="h-px flex-grow bg-border-subtle" />
            <span className="font-caption text-[10px] text-foreground-subtle opacity-60">Vol_01 // Issue_42</span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="noise shadow-premium mt-10 rotate-1 border border-border-subtle bg-manila p-8 sm:p-10">
            <h3 className="font-caption border-b border-primary/20 pb-3 text-[11px] font-bold tracking-widest uppercase">
              Specimen label: 042
            </h3>
            <p className="font-mono mt-6 text-lg text-foreground italic">
              &ldquo;Item 042 // Weekly Highlight: Finding the right light in the archives.&rdquo;
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-primary/10 pt-6">
              <div>
                <span className="font-caption block text-[9px] text-foreground-subtle uppercase">Date</span>
                <span className="text-sm text-foreground">2026.07.25</span>
              </div>
              <div>
                <span className="font-caption block text-[9px] text-foreground-subtle uppercase">Status</span>
                <span className="text-sm font-bold text-primary">Curated</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-8 max-w-md border-l-2 border-border-strong pl-4 text-sm leading-relaxed text-foreground-muted italic">
            A recurring log of visual discoveries and structural observations from the ongoing digitization of the
            Chan-Sato archives.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
