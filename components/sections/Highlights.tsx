"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { highlights } from "@/data/highlights";
import type { HighlightCategory, HighlightEntry } from "@/types";
import { Reveal } from "@/components/animations/Reveal";
import { HighlightModal } from "@/components/ui/HighlightModal";
import { cn } from "@/lib/utils";

const filters: ("All" | HighlightCategory)[] = ["All", "Karate", "School", "Recognition", "Leadership", "Service"];

export function Highlights() {
  const [filter, setFilter] = useState<"All" | HighlightCategory>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<HighlightEntry | null>(null);

  const filtered = useMemo(() => {
    return highlights.filter((item) => {
      const matchesFilter = filter === "All" || item.category === filter;
      const matchesQuery =
        query.trim() === "" ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <section id="highlights" className="bg-background-alt py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle">
                Highlights
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">
                Karate titles, school recognition, and leadership — {filtered.length} of {highlights.length}.
              </p>
            </Reveal>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground-subtle" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              suppressHydrationWarning
              className="w-full border-b border-border-strong bg-transparent py-2 pl-6 text-sm text-foreground placeholder:text-foreground-subtle focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              data-active={filter === item}
              className={cn(
                "link-underline text-xs font-semibold uppercase tracking-[0.08em] transition-colors",
                filter === item ? "text-primary" : "text-foreground-subtle hover:text-foreground"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 divide-y divide-border-subtle border-t border-border-strong">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((item, index) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                onClick={() => setSelected(item)}
                className="group flex w-full items-baseline gap-4 py-5 text-left sm:gap-6"
              >
                <span className="font-serif hidden w-8 shrink-0 text-sm italic text-foreground-subtle sm:block">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-medium text-foreground transition-colors group-hover:text-primary sm:text-lg">
                    {item.title}
                  </p>
                  <p className="mt-1 truncate text-sm text-foreground-muted">{item.summary}</p>
                </div>
                <span className="hidden shrink-0 text-xs font-medium uppercase tracking-wide text-foreground-subtle md:block">
                  {item.category}
                </span>
                <span className="shrink-0 text-xs font-medium text-foreground-subtle">{item.year}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 -translate-x-1 text-foreground-subtle opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <Reveal>
            <div className="mt-10 border-t border-dashed border-border-strong py-16 text-center">
              <p className="text-sm text-foreground-muted">No highlights match &ldquo;{query}&rdquo;.</p>
            </div>
          </Reveal>
        )}
      </div>

      <HighlightModal highlight={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
