"use client";

import Link from "next/link";
import { worlds, momentsPreview } from "@/data/worlds";
import { useUnlockGate } from "@/components/providers/UnlockProvider";

// Nu-Brutalism experiment for a sitemap/directory page the site didn't have
// yet -- raw exposed grid, oversized grotesque numerals, stark black/white
// blocking with burgundy as the one contrast color (not a foreign palette).
// Deliberately self-contained (this component + its one page route) so it's
// easy to pull out entirely if it doesn't earn its place -- Emily's own
// call, not settled yet.
const ENTRIES = [
  { number: "00", label: "Home", href: "/", kicker: "Prologue" },
  ...worlds.map((w) => ({ number: w.number, label: w.label, href: `/worlds/${w.slug}`, kicker: w.kicker })),
  { number: momentsPreview.number, label: momentsPreview.label, href: "/moments", kicker: momentsPreview.kicker },
];

export function DirectoryGrid() {
  const { isUnlocked, requestUnlock } = useUnlockGate();

  return (
    <section className="min-h-screen bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="border-4 border-foreground p-4 sm:p-6">
          <span className="font-mono text-[10px] tracking-[0.2em] text-foreground-subtle uppercase">
            Sitemap / All Volumes
          </span>
          <h1 className="mt-2 font-sans text-5xl leading-[0.9] font-extrabold tracking-tight text-foreground uppercase sm:text-7xl">
            Directory
          </h1>
        </div>

        <ul className="mt-1 grid grid-cols-1 border-4 border-t-0 border-foreground sm:grid-cols-2">
          {ENTRIES.map((entry, i) => {
            const isMoments = entry.href === "/moments";
            const locked = !isMoments && entry.href !== "/" && !isUnlocked;
            return (
              <li key={entry.href} className="border-b-4 border-foreground sm:[&:nth-child(odd)]:border-r-4">
                <Link
                  href={entry.href}
                  onClick={(e) => {
                    if (locked) {
                      e.preventDefault();
                      requestUnlock(entry.href);
                    }
                  }}
                  className="group flex items-stretch"
                >
                  <span
                    className={
                      "flex w-24 shrink-0 items-center justify-center border-r-4 border-foreground font-sans text-3xl font-extrabold transition-colors sm:w-32 sm:text-4xl " +
                      (i % 3 === 0
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-foreground group-hover:bg-foreground group-hover:text-background")
                    }
                  >
                    {entry.number}
                  </span>
                  <span className="flex flex-1 flex-col justify-center gap-1 p-5 sm:p-7">
                    <span className="font-mono text-[9px] tracking-[0.15em] text-foreground-subtle uppercase">
                      {entry.kicker}
                    </span>
                    <span className="font-sans text-2xl font-extrabold tracking-tight text-foreground uppercase sm:text-3xl">
                      {entry.label}
                    </span>
                  </span>
                  <span className="flex w-14 shrink-0 items-center justify-center border-l-4 border-foreground font-mono text-lg text-foreground-subtle transition-colors group-hover:bg-foreground group-hover:text-background sm:w-16">
                    {locked ? "🔒" : "→"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="font-mono mt-6 text-[10px] tracking-[0.1em] text-foreground-subtle uppercase">
          {ENTRIES.length} entries indexed
        </p>
      </div>
    </section>
  );
}

export default DirectoryGrid;
