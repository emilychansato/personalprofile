"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <section id="experience" className="py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle">
            Work experience
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-md text-lg text-foreground sm:text-xl">
            Over 1,300 hours of paid work across three roles, alongside karate and school.
          </p>
        </Reveal>

        <div className="mt-12 divide-y divide-border-strong border-t border-b border-border-strong">
          {experience.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <Reveal key={item.id} delay={index * 0.04} y={12}>
                <div>
                  <button
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-6 text-left"
                  >
                    <div>
                      <p
                        className={cn(
                          "text-lg font-medium transition-colors sm:text-xl",
                          isOpen ? "text-primary" : "text-foreground group-hover:text-primary"
                        )}
                      >
                        {item.role}
                      </p>
                      <p className="mt-1 text-sm text-foreground-muted">
                        {item.organization} · {item.location}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-4">
                      <span className="hidden text-xs font-medium tracking-wide text-foreground-subtle sm:block">
                        {item.startDate} — {item.endDate}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="flex h-7 w-7 shrink-0 items-center justify-center text-foreground-muted"
                      >
                        <Plus className="h-4 w-4" />
                      </motion.span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7">
                          <p className="text-sm text-foreground-subtle sm:hidden">
                            {item.startDate} — {item.endDate}
                          </p>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-foreground-muted sm:mt-0">
                            {item.description}
                          </p>
                          <ul className="mt-4 space-y-1.5">
                            {item.achievements.map((achievement) => (
                              <li key={achievement} className="flex gap-2.5 text-sm text-foreground-muted">
                                <span className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                                {achievement}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                            {item.tags.map((tag) => (
                              <span key={tag} className="text-xs font-medium text-primary">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
