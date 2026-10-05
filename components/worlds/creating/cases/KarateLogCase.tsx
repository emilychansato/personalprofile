import { VisitSiteButton, InViewVideo } from "@/components/worlds/creating/CreatingPrimitives";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";
import { KarateIndexTabs } from "@/components/worlds/creating/cases/KarateIndexTabs";

export function KarateLogCase() {
  return (
    <CaseShell fileId="P-03" title="Karate Log" subtitle="Personal project, a web app" status="In beta" slug="karate-log">
      <InViewVideo
        src="/worlds/creating/karatetraininglog.mp4"
        className="mx-auto aspect-[496/886] max-h-[640px] w-full max-w-sm border border-border-subtle object-cover"
      />

      <p className="text-base leading-relaxed text-foreground-muted">
        Building this personal profile is what got me teaching myself to code, and karate was the first place
        I pointed that new skill. I&rsquo;ve trained and competed for over twelve years, and no real training
        log exists for a sport this size, certainly not one built for a club like mine. So I built one myself,
        for my teammates to actually use.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        The app runs on five tabs, the fifth, <em>Unfiltered</em>, built around the mental side of the sport
        specifically, the part most training logs skip entirely.
      </p>

      <KarateIndexTabs />

      <p className="text-base leading-relaxed text-foreground-muted">
        Motivation isn&rsquo;t something that stays with you across twelve years of competing. I&rsquo;ve gone
        through real stretches without it, stress and expectations included, one of them a full year away from
        the sport entirely. Coming back is what changed what I wanted <em>Unfiltered</em> to actually be: open
        space to log how you&rsquo;re feeling that day, a journal entry with no required structure and no
        filter. Plenty of the athletes I train alongside go through the same thing, usually with nowhere to
        put it.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        <em>Unfiltered</em> also holds a <em>&ldquo;Why I Do It&rdquo;</em> entry you can keep coming back to
        and editing whenever it changes, not something you write once and leave: the reason you train, saved
        somewhere you&rsquo;ll actually see it again. <em>Unfiltered</em> itself links out to research on
        athlete burnout and motivation, and shows an average-mood display.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        The app also includes a Resources page: a collection of approved WKF resources, with an AI chatbot
        that answers using only those sources. The idea is to make the information easier to search without
        having the chatbot make things up or rely on unverified information.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <span className="font-caption text-[10px] text-foreground-subtle">Deployed, still actively edited</span>
        <VisitSiteButton href="https://karate-training-log.vercel.app/welcome" label="Visit the log" />
      </div>
    </CaseShell>
  );
}
