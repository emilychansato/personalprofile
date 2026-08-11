import { VisitSiteButton, InViewVideo } from "@/components/worlds/creating/CreatingArchive";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";

export function KarateLogCase() {
  return (
    <CaseShell fileId="P-03" title="Karate OS" subtitle="Personal project, a web app" status="In beta">
      <InViewVideo
        src="/worlds/creating/karatetraininglog.mp4"
        className="mx-auto aspect-[496/886] max-h-[640px] w-full max-w-sm border border-border-subtle object-cover"
      />

      <p className="text-base leading-relaxed text-foreground-muted">
        Building this website is what got me teaching myself to code, and karate is where I decided to point
        that new skill first, not two passions forced together, just two things I actually care about landing
        on the same page. I&rsquo;ve trained and competed for over eleven years, and there was no real training
        log built for a sport this size, especially not around here, so I built one myself, for my club and my
        teammates to actually use.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        The app has five tabs. Dashboard gives an overview at a glance, Logs is where training sessions get
        recorded, Comps tracks competition results, and Profile holds personal settings. The fifth, Unfiltered,
        is the one built around the mental side of the sport specifically.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        Eleven years of competing does not come with constant motivation. I went through real stretches
        without it: stress, expectations, a full year where I stepped away entirely. Coming back changed what
        I wanted that tab to be. It&rsquo;s just open space to log how you&rsquo;re actually feeling that day, a
        journal entry with no structure and no filter. A lot of the athletes I know go through the same thing
        with nowhere to put it.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        Unfiltered also has a Why I Do It entry you write once and keep coming back to: the reason you train,
        saved somewhere you&rsquo;ll actually see it again. It links out to research on athlete burnout and
        motivation, shows an average-mood display, and lists resources like therapist directories, things I
        think would have helped me back then too.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <span className="font-caption text-[10px] text-foreground-subtle">Deployed, still actively edited</span>
        <VisitSiteButton href="https://karate-training-log.vercel.app/welcome" label="Visit the log" />
      </div>
    </CaseShell>
  );
}
