"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { highlights } from "@/data/highlights";
import type { HighlightCategory, HighlightEntry } from "@/types";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HighlightModal } from "@/components/ui/HighlightModal";
import { categoryStyles } from "@/components/sections/Highlights.styles";
import { cn } from "@/lib/utils";

const filters: ("All" | HighlightCategory)[] = ["All", "Karate", "School", "Recognition", "Leadership", "Service"];

const statusStyles: Record<HighlightEntry["status"], string> = {
  Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Ongoing: "bg-primary/10 text-primary",
  Completed: "bg-foreground-subtle/10 text-foreground-muted",
};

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
    <section id="highlights" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Highlights"
            title="Highlights"
            description="Karate titles, school recognition, and leadership roles — filter by category or search."
          />

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-subtle" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search highlights..."
              suppressHydrationWarning
              className="w-full rounded-full border border-border-subtle bg-surface py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-foreground-subtle focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                filter === item ? "text-primary-foreground" : "text-foreground-muted hover:text-foreground"
              )}
            >
              {filter === item && (
                <motion.span
                  layoutId="highlight-filter-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelected(item)}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface text-left shadow-sm transition-all hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-premium-lg"
              >
                <div
                  className={cn(
                    "relative h-28 w-full bg-gradient-to-br transition-transform duration-500 group-hover:scale-105",
                    categoryStyles[item.category].gradient
                  )}
                >
                  <span
                    className={cn(
                      "absolute left-4 top-4 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md",
                      statusStyles[item.status]
                    )}
                  >
                    {item.status}
                  </span>
                  <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className={cn("w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold", categoryStyles[item.category].badge)}>
                    {item.category}
                  </span>
                  <h3 className="font-display mt-3 text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-xs font-medium text-foreground-subtle">{item.year}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">{item.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="rounded-full bg-background px-2 py-0.5 text-[10px] font-medium text-foreground-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <Reveal>
            <div className="mt-10 rounded-2xl border border-dashed border-border-strong py-16 text-center">
              <p className="text-sm text-foreground-muted">No highlights match &ldquo;{query}&rdquo;.</p>
            </div>
          </Reveal>
        )}
      </div>

      <HighlightModal highlight={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
