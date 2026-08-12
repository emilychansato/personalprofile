import { Reveal } from "@/public/animations/Reveal";

// Emily's own account, given in full (2026-08-12) and lightly cleaned up for
// repetition/false starts, not rewritten or invented. The Joey's Shipyards
// job this describes wasn't previously in data/experience.ts and has been
// added there too, this is the first time it's told anywhere on the site.
export function WorkStory() {
  return (
    <section className="border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">How It Started</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-serif mt-3 text-3xl text-foreground italic sm:text-4xl">The long way to Hollyburn.</h2>
        </Reveal>

        <div className="mt-10 space-y-5 text-base leading-relaxed text-foreground-muted">
          <Reveal delay={0.1}>
            <p>
              It started in the summer after grade seven, when I began going out with my friends more. I&apos;d
              ask my parents for $5-$10 for snacks or lunch, and after one too many asks in a single week, the
              answer was nothing. So I figured I should start thinking about how to earn my own money.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p>
              I still wanted to go out with my friends, so to be able to, I downloaded Indeed and applied to
              over fifty jobs. I got around ten replies back, which dropped to two interviews once I told them
              I was thirteen.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              The first interview was at Ancora Ambleside. About ten or fifteen minutes in, they told me I was
              too short, too young, and probably wouldn&apos;t be able to reach what I&apos;d need to reach to
              do the job.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p>
              But I had a second interview lined up, at Joey&apos;s Shipyards. I went the following week and
              somehow made it past round one. A week after that came the second interview, and a few days
              later I found out I&apos;d gotten the job.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p>
              I worked there for a few weeks, and at one point ended up working seven days straight: Thursday
              through Sunday to close out one week, then Monday through Wednesday to open the next, all in
              eight-hour shifts. That one stretch alone earned me almost $1,000. Definitely enough for a lot
              of $5-$10 lunches with friends.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <p>
              But that wasn&apos;t the end of it. Ancora Ambleside found out I&apos;d started working at
              Joey&apos;s Shipyards and reached out to ask if I wanted to come work there instead: it was
              closer to home and paid $3/hour more. I said yes, and started at Ancora Ambleside in September
              2022.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <p>
              I stayed there for over a year, made more than $10,000 while working all through grade eight,
              and met some genuinely hilarious, wonderful people I&apos;m still grateful to call friends.
            </p>
          </Reveal>
          <Reveal delay={0.45}>
            <p>
              Around August 2023, a lot of that staff started leaving for other jobs, and since the people
              were what I valued most about being there, I ended up quitting too, not long after.
            </p>
          </Reveal>
          <Reveal delay={0.5}>
            <p>
              After a few months off, I got another job in early 2024 at Hollyburn Country Club as a youth
              leader. I&apos;ve been there for over two and a half years now, supervising and interacting with
              kids under twelve and their parents, making sure it&apos;s a fun, safe environment for everyone.
            </p>
          </Reveal>
          <Reveal delay={0.55}>
            <p>
              Having worked all through high school, and even before it, I&apos;ve missed hangouts and given up
              plenty of other activities along the way. But between scraping dried pasta sauce off of over two
              hundred plates during a rush, trying to scale fish while it flew back in my face, hauling boxes
              of empty beer bottles, cardboard, and organics to the downstairs alley every shift, and being
              the &ldquo;monster&rdquo; chasing screaming, laughing kids, I&apos;ve learned and developed
              things only these experiences could have given me.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
