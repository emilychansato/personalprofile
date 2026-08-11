import { VisitSiteButton } from "@/components/worlds/creating/CreatingArchive";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";

export function FirstDayCase() {
  return (
    <CaseShell
      fileId="P-01"
      title="FirstDay"
      subtitle="Western Ivey Summer Business Program, Team Capstone"
      status="Live"
    >
      <video
        src="/worlds/creating/FirstDay.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        controls={false}
        className="aspect-[1920/932] w-full border border-border-subtle object-cover"
      />

      <p className="text-base leading-relaxed text-foreground-muted">
        From August 3 to 7, I attended Western Ivey&rsquo;s Summer Business Program, a week-long immersion at
        Ivey Business School where MBA mentors and faculty walk high schoolers through real venture-building:
        market research, financial modeling, pitching. We were placed in randomized teams of five and given a
        capstone brief: find the barriers keeping youth from participating in local activities, organizations,
        and support systems, then design a solution.
      </p>

      <p className="text-base leading-relaxed text-foreground-muted">
        My team built <span className="text-foreground">FirstDay</span>, a platform that gathers trial days and
        drop-in sessions from sports teams, arts studios, tutoring programs, and community clubs across the
        GTA into one searchable place, so trying something new doesn&rsquo;t depend on already knowing someone
        on the inside. Users build an interest profile, get matched to nearby trial days ranked by relevance
        and transit distance, then RSVP solo or with friends, with parental consent built in for anyone under
        16.
      </p>

      <blockquote className="border-l-2 border-primary bg-accent/40 py-3 pl-5 font-signature text-xl text-foreground italic">
        &ldquo;Nobody shows up alone on Firstday.&rdquo;
      </blockquote>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <span className="font-caption text-[10px] text-foreground-subtle">5-day team capstone</span>
        <VisitSiteButton href="https://www.firstday.space/" label="Visit FirstDay" />
      </div>
    </CaseShell>
  );
}
