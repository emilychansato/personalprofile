import type { WorldTakeaways as WorldTakeawaysData } from "@/types";
import { Reveal, StaggerGroup, StaggerItem } from "@/public/animations/Reveal";

// Closes the page in the same object language CreatingArchive opens it
// with (folder tab, "Loc:" stamp, manila stock, a slight rotation), instead
// of dissolving into the generic WorldTakeaways bullet list -- the filing-
// cabinet metaphor should pay off at the end, not just run through the
// middle of the page.
export function CreatingTakeaways({ takeaways }: { takeaways: WorldTakeawaysData }) {
  return (
    <section id="takeaways" className="scroll-mt-24 border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <span className="folder-tab inline-block -rotate-1 bg-accent px-4 py-1.5">
            <span className="font-caption text-[9px] leading-tight text-primary">{takeaways.heading}</span>
          </span>

          {/* Vogue-critic flagged the full-strength bg-manila as reading like
              a saturated yellow sticky note next to the site's burgundy/
              cream system, and as the single largest solid-color shape on
              the page. Toned down to the same aged-paper cream FirstDayBadge
              uses (#f6f1e2), so it echoes the case pages' object language
              instead of introducing an off-palette color at the very end. */}
          <div className="mt-4 -rotate-[0.6deg] border border-border-strong bg-[#f6f1e2] p-8 text-[#241b16] shadow-premium-lg sm:p-10">
            <span className="font-caption text-[10px] text-primary/80">Loc: /Creating/Drawer_04/Close</span>

            <StaggerGroup className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2" stagger={0.06}>
              {takeaways.points.map((point, index) => (
                <StaggerItem key={index}>
                  <div className="border-l-2 border-primary pl-4">
                    <p className="text-base leading-relaxed text-[#241b16]">{point}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
