"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { worlds } from "@/data/worlds";
import { MagneticLink } from "@/components/ui/MagneticLink";

// Ref.36 — the magnetic-pull effect was over-applied across Speaking/Work/
// Creating/School (it lives here since this pager renders on every World
// page). Keeping it on "Next world" only, as this pager's one true anchor
// CTA (the forward path through the archive); "Previous" gets a different,
// still-lively treatment instead of a flattened plain hover -- a quick
// elastic underline-sweep with a color wash, spring-eased.
function AnimatedPagerLink({
  href,
  label,
  world,
  align,
}: {
  href: string;
  label: string;
  world: string;
  align: "left" | "right";
}) {
  return (
    <Link
      href={href}
      className={`group relative flex min-w-0 items-center gap-2 text-foreground-subtle transition-colors hover:text-primary ${
        align === "right" ? "justify-end text-right" : ""
      }`}
    >
      {align === "left" && <ArrowLeft className="h-4 w-4 flex-shrink-0 transition-transform group-hover:-translate-x-0.5" />}
      <span className="relative min-w-0">
        <span className="font-caption block text-[9px] text-foreground-subtle">{label}</span>
        <span className="font-serif block truncate text-base italic">{world}</span>
        <motion.span
          aria-hidden
          className="absolute -bottom-1 left-0 h-[1.5px] w-full origin-left bg-primary"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      </span>
      {align === "right" && <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}

// Bottom-of-page prev/next between worlds, cycling through data/worlds.ts's
// own order (Moments isn't part of that array — it's a separate archive,
// not one of the six life "worlds" — so it's never a pager target).
export function WorldPagerNav({ currentSlug }: { currentSlug: string }) {
  const index = worlds.findIndex((world) => world.slug === currentSlug);
  if (index === -1) return null;

  const previous = worlds[(index - 1 + worlds.length) % worlds.length];
  const next = worlds[(index + 1) % worlds.length];

  return (
    <div className="border-t border-border-subtle py-10 sm:py-12">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-6 px-6 sm:px-8">
        <AnimatedPagerLink href={`/worlds/${previous.slug}`} label="Previous world" world={previous.label} align="left" />

        <MagneticLink
          href={`/worlds/${next.slug}`}
          pull={0.2}
          className="link-underline group flex min-w-0 items-center justify-end gap-2 text-right text-foreground-subtle transition-colors hover:text-primary"
        >
          <span className="min-w-0">
            <span className="font-caption block text-[9px] text-foreground-subtle">Next world</span>
            <span className="font-serif block truncate text-base italic">{next.label}</span>
          </span>
          <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
        </MagneticLink>
      </div>
    </div>
  );
}
