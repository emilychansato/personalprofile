import { PlaceholderFrame, VisitSiteButton } from "@/components/worlds/creating/CreatingArchive";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";

export function KarateLogCase() {
  return (
    <CaseShell fileId="P-03" title="Karate Training Log" subtitle="Personal project (name TBD)" status="In beta">
      <PlaceholderFrame label="Screenshot pending" aspect="aspect-[4/3]" />

      <p className="text-base leading-relaxed text-foreground-muted">
        Building this website is what got me teaching myself to code, and karate is what I pointed it at
        first. I&rsquo;ve trained and competed for over eleven years, and there was no real training log built
        for a sport this size, especially not around here, so I built one for myself, my club, and my
        teammates to actually use.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        Eleven years of competing does not come with constant motivation. I went through real stretches
        without it: stress, expectations, a full year where I stepped away entirely. Coming back changed what
        I wanted this app to be. One tab, Unfiltered, is just open space to log how you&rsquo;re actually
        feeling that day, a journal entry with no structure and no filter. A lot of the athletes I know go
        through the same thing with nowhere to put it.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        Another section, Why I Do It, is a journal entry you write once and keep coming back to: the reason
        you train, saved somewhere you&rsquo;ll actually see it again. The app also links out to research on
        athlete burnout and motivation, an average-mood display, and resources like therapist directories,
        things I think would have helped me back then too.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <span className="font-caption text-[10px] text-foreground-subtle">Deployed, still actively edited</span>
        <VisitSiteButton href="https://karate-training-log.vercel.app/welcome" label="Visit the log" />
      </div>
    </CaseShell>
  );
}
