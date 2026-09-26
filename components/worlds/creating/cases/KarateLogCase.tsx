import { VisitSiteButton, InViewVideo } from "@/components/worlds/creating/CreatingPrimitives";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";

export function KarateLogCase() {
  return (
    <CaseShell fileId="P-03" title="Karate OS" subtitle="Personal project, a web app" status="In beta" slug="karate-log">
      <InViewVideo
        src="/worlds/creating/karatetraininglog.mp4"
        className="mx-auto aspect-[496/886] max-h-[640px] w-full max-w-sm border border-border-subtle object-cover"
      />

      <p className="text-base leading-relaxed text-foreground-muted">
        Building this website is what got me teaching myself to code, and karate was the first place I pointed
        that new skill. Not two passions forced together for the sake of it, just two things I already cared
        about finally landing on the same page. I&rsquo;ve trained and competed for over eleven years, and no
        real training log exists for a sport this size, certainly not one built for a club like mine, so I
        built one myself, for my teammates to actually use.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        The app runs on five tabs: Dashboard gives an overview at a glance, Logs is where training sessions get
        recorded, Comps tracks competition results, and Profile holds personal settings. The fifth,{" "}
        <em>Unfiltered</em>, is built around the mental side of the sport specifically, the part most training
        logs skip entirely.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        Motivation isn&rsquo;t something that stays with you across eleven years of competing. I&rsquo;ve gone
        through real stretches without it, stress and expectations included, one of them a full year away from
        the sport entirely. Coming back is what changed what I wanted <em>Unfiltered</em> to actually be: open
        space to log how you&rsquo;re feeling that day, a journal entry with no required structure and no
        filter. Plenty of the athletes I train alongside go through the same thing, usually with nowhere to
        put it.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        <em>Unfiltered</em> also holds a <em>Why I Do It</em> entry you can keep coming back to and editing
        whenever it changes, not something you write once and leave: the reason you train, saved somewhere
        you&rsquo;ll actually see it again. It links out to research on athlete burnout and motivation, shows
        an average-mood display, and includes a Resources page built around real, approved WKF resources,
        along with an AI chatbot that only answers from those attached sources, so what it tells you is
        actually vetted, not just the model guessing.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <span className="font-caption text-[10px] text-foreground-subtle">Deployed, still actively edited</span>
        <VisitSiteButton href="https://karate-training-log.vercel.app/welcome" label="Visit the log" />
      </div>
    </CaseShell>
  );
}
