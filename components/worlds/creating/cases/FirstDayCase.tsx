import { VisitSiteButton, InViewVideo } from "@/components/worlds/creating/CreatingPrimitives";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";
import { FirstDayBadge } from "@/components/worlds/creating/cases/FirstDayBadge";
import { ShinyText } from "@/components/ui/ShinyText";

export function FirstDayCase() {
  return (
    <CaseShell
      fileId="P-04"
      title="FirstDay"
      subtitle="Western Ivey Summer Business Program, Team Capstone Project"
      status="Live"
      slug="firstday"
    >
      <InViewVideo
        src="/worlds/creating/FirstDay.mp4"
        className="aspect-[1920/932] w-full border border-border-subtle object-cover"
      />

      <p className="text-base leading-relaxed text-foreground-muted">
        This summer, from August 3 to 7, I attended Western Ivey&rsquo;s Summer Business Program, a five-day
        immersion at Ivey Business School where MBA mentors and faculty walk high schoolers through real
        venture-building: market research, financial modeling, pitching. We were placed in randomized teams of
        five and given a capstone brief: <em>Find the barriers keeping youth from participating in local
        activities, organizations, and support systems, then design a solution.</em>
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        Working through it, we kept landing on the same root cause: the programs themselves aren&rsquo;t the
        problem, plenty already exist. What actually keeps teens and young people from joining a program,
        opportunity, or activity is one feeling: if nobody I know is going, I&rsquo;m not going either. That
        was something every one of us on the team had personally felt, so my team built{" "}
        <a href="https://www.firstday.space/" target="_blank" rel="noopener noreferrer">
          <ShinyText text="FirstDay" className="font-medium" />
        </a>{" "}
        to fix exactly that.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        FirstDay gathers trial days and drop-in sessions, not just from sports teams and arts studios, but
        tutoring programs, community clubs, counseling and support groups, and plenty of other opportunities
        most teens never hear about, into a tailored, searchable place, displayed as a cumulative calendar.
        Users build an interest profile, get matched to nearby trial days ranked by relevance and transit
        distance, then RSVP solo or with friends, with parental consent built in for anyone under 16. This
        means trying something new doesn&rsquo;t depend on already knowing someone on the inside.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        Every listing shows what the activity is, where it is, the general age group, and how many new
        first-timers are attending.
      </p>

      <blockquote className="border-l-2 border-primary bg-accent/40 py-3 pl-5 font-signature text-xl text-foreground italic">
        &ldquo;Nobody shows up alone on Firstday.&rdquo;
      </blockquote>

      <FirstDayBadge />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <span className="font-caption text-[10px] text-foreground-subtle">5-day team capstone</span>
        <VisitSiteButton href="https://www.firstday.space/" label="Visit FirstDay" />
      </div>
    </CaseShell>
  );
}
