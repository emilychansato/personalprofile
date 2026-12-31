import { VisitSiteButton, InViewVideo } from "@/components/worlds/creating/CreatingPrimitives";
import { CaseShell } from "@/components/worlds/creating/cases/CaseShell";

const text = "text-base leading-relaxed text-foreground-muted";

export function HomeroomCase() {
  return (
    <CaseShell fileId="P-01" title="Homeroom" subtitle="Personal project, a web app" status="Live" slug="homeroom">
      <InViewVideo
        src="/worlds/creating/homeroom.mp4"
        poster="/worlds/creating/homeroom-poster.jpg"
        className="aspect-video w-full border border-border-subtle object-cover"
      />

      <p className={text}>
        School, deadlines, emails, languages and news each lived somewhere different. I wanted one page
        that showed my week, on my laptop and on my phone.
      </p>

      <p className={text}>
        Homeroom pulls in my Google Classroom work and my university application tracker, drafts email
        replies for me to check, and has Japanese and Chinese speaking practice, a news summary, goals,
        a purchase log and a weekly wrap-up.
      </p>

      <p className={text}>
        Then I made a version other people can use. They sign up, sync their own classes and documents,
        and choose their languages, news topics, colours and mascot.
      </p>

      <p className={text}>
        I built it with Claude. I decided what it should do and how it should look, tested it, and kept
        sending back what did not work.
      </p>

      <p className={text}>
        One bug: I added two purchases and they disappeared. Saves were failing because of how the file
        storage labelled each version of my data. Removing that extra label from the check fixed it.
      </p>

      <p className={text}>It runs on Vercel, with serverless functions and private file storage.</p>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
        <span className="font-caption text-[10px] text-foreground-subtle">
          Making an account needs an invite code
        </span>
        <VisitSiteButton href="https://homeroom-friends.vercel.app" label="Visit Homeroom" />
      </div>
    </CaseShell>
  );
}
