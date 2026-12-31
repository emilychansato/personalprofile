import { Reveal } from "@/public/animations/Reveal";

// Emily's own account, in the shorter version she chose (2026-12-31).
const PARAGRAPHS = [
  <>
    The summer after grade seven, I asked my parents for snack money one too many times in a week, and the
    answer was no. So, at thirteen, I downloaded Indeed and applied to over ninety jobs.
  </>,
  <>
    Ancora Ambleside told me I was too short and too young. Joey&apos;s Shipyards gave me a chance. A few
    weeks later, Ancora asked me to come work for them after all, and I stayed for over a year, washing
    dishes, doing garbage runs, prepping food and helping with other kitchen duties, and meeting great
    people along the way.
  </>,
  <>
    In early 2024 I joined Hollyburn Country Club as a youth leader, where I look after kids under twelve
    and try to keep things fun and safe for them and their parents.
  </>,
  <>
    Working through high school has meant missing some hangouts. It has also meant scraping pasta sauce off
    hundreds of plates, having fish scales fly back in my face and playing the monster for a pack of
    shrieking kids, and I&apos;m grateful for what each one taught me.
  </>,
];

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
          {PARAGRAPHS.map((paragraph, index) => (
            <Reveal key={index} delay={0.1 + index * 0.05}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
