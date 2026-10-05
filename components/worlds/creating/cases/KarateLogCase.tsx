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
        Building this personal profile is what got me learning how to code (more like vibe coding, honestly),
        and I decided to point those new skills at another passion of mine: karate.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        I&rsquo;ve trained and competed for over twelve years, and I couldn&rsquo;t find a training log that
        really worked for the way my teammates and I train. Most were either too general or focused almost
        entirely on physical performance. So I decided to build one myself.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        Karate Log brings training sessions, competition results, and the mental side of training into one
        place. It runs on five main tabs:
      </p>

      <KarateIndexTabs />

      <p className="text-base leading-relaxed text-foreground-muted">
        Training logs usually focus on what you did, not how you were doing. <em>Unfiltered</em> adds a place
        to record your mood, write freely about training, and keep a <em>&ldquo;Why I Do It&rdquo;</em> entry
        that can be changed over time.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        After twelve years of competing, I&rsquo;ve had periods where motivation was difficult, including a
        year away from karate. That made me want to include something in the app for the parts of training
        that don&rsquo;t show up in competition results or workout stats.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        <em>Unfiltered</em> also includes an average-mood view and links to research on athlete motivation
        and burnout.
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
