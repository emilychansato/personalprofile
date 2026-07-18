"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Lightbulb,
  Mic,
  Swords,
  type LucideIcon,
} from "lucide-react";
import { worlds, momentsPreview } from "@/data/worlds";
import { Reveal } from "@/components/animations/Reveal";
import { CardSwap, Card, useCardFront } from "@/components/ui/CardSwap";
import { cn } from "@/lib/utils";

const WORLD_ICON: Record<string, LucideIcon> = {
  karate: Swords,
  work: Briefcase,
  school: GraduationCap,
  creating: Lightbulb,
  speaking: Mic,
};

// Grayscale stock placeholders — swap for real photography later. One per
// world, standing in for the "cover" image on each file's panel.
const WORLD_PHOTO: Record<string, string> = {
  karate: "https://picsum.photos/seed/world-karate/500/500?grayscale",
  work: "https://picsum.photos/seed/world-work/500/500?grayscale",
  school: "https://picsum.photos/seed/world-school/500/500?grayscale",
  creating: "https://picsum.photos/seed/world-creating/500/500?grayscale",
  speaking: "https://picsum.photos/seed/world-speaking/500/500?grayscale",
};

function DiveDeeperLink({ href }: { href: string }) {
  const isFront = useCardFront();
  return (
    <Link
      href={href}
      onClick={(e) => e.stopPropagation()}
      tabIndex={isFront ? 0 : -1}
      aria-hidden={!isFront}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium text-primary opacity-0 transition-all duration-300",
        "pointer-events-none group-data-[front=true]:pointer-events-auto group-data-[front=true]:opacity-100"
      )}
    >
      Dive deeper
      <ArrowUpRight className="h-4 w-4" />
    </Link>
  );
}

export function WorldsPreview() {
  return (
    <section id="worlds" className="overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="font-caption text-[11px] text-primary">My Worlds</span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">
            Six worlds, one person. Start wherever pulls you in.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-caption mt-4 text-[10px] text-foreground-subtle">
            {momentsPreview.kicker} {momentsPreview.summary}
          </p>
        </Reveal>
      </div>

      {/* Wider than the reading column above — these are meant to dominate the section. */}
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="relative mt-12 h-[560px] w-full">
          <CardSwap width={210} height={520} spacing={224} delay={2200}>
            {worlds.map((world) => {
              const isDraft = world.status === "draft";
              const Icon = WORLD_ICON[world.slug];
              return (
                <Card
                  key={world.slug}
                  aria-label={`${world.label} — bring to front`}
                  className={cn(isDraft && "opacity-90")}
                >
                  <div className="flex h-full w-full flex-col">
                    {/* Tab — the vertical "file" header, same width as the body below it */}
                    <div className="flex shrink-0 items-center justify-between border-b border-border-subtle bg-background-alt px-4 py-3">
                      <span className="font-caption text-[10px] tracking-[0.2em] text-foreground-subtle">
                        {world.kicker}
                      </span>
                      {isDraft && <span className="font-caption text-[9px] text-foreground-subtle">Soon</span>}
                    </div>

                    <div className="flex flex-1 flex-col">
                      <div className="noise relative h-[46%] shrink-0 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element -- placeholder photo, external picsum URL */}
                        <img
                          src={WORLD_PHOTO[world.slug]}
                          alt=""
                          aria-hidden
                          className="absolute inset-0 h-full w-full object-cover grayscale"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-accent/70 mix-blend-multiply" />
                        {Icon && (
                          <Icon
                            strokeWidth={1}
                            className="absolute -right-5 -bottom-5 h-32 w-32 text-primary-foreground/25"
                          />
                        )}
                        <span className="font-serif absolute top-4 left-5 text-3xl text-primary-foreground/90 italic">
                          {world.number}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="font-serif text-2xl text-foreground italic sm:text-3xl">{world.label}</p>
                          <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-foreground-muted">
                            {world.summary}
                          </p>
                        </div>

                        <div className="mt-3">
                          <DiveDeeperLink href={`/worlds/${world.slug}`} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </CardSwap>
        </div>
      </div>
    </section>
  );
}
