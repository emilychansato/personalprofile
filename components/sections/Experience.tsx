"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Work experience"
          description="Over 1,300 hours of paid work across three roles, alongside karate and school."
        />

        <div className="relative mt-16">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-border-strong to-transparent sm:left-[19px]" />

          <div className="space-y-12">
            {experience.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <div className="relative pl-10 sm:pl-14">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 350, damping: 20, delay: index * 0.06 + 0.15 }}
                    className="shadow-premium absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-primary sm:h-10 sm:w-10"
                  >
                    <Briefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </motion.span>

                  <div className="group rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-premium">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">{item.role}</h3>
                      <span className="rounded-full border border-border-subtle bg-background px-3 py-1 text-xs font-medium text-foreground-muted">
                        {item.startDate} — {item.endDate}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {item.organization} · {item.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{item.description}</p>
                    <ul className="mt-4 space-y-1.5">
                      {item.achievements.map((achievement) => (
                        <li key={achievement} className="flex gap-2.5 text-sm text-foreground-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
