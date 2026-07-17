"use client";

import { motion } from "framer-motion";
import { LayoutGrid, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { useState } from "react";
import { skillCategories } from "@/data/skills";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ElementType> = {
  MessageCircle,
  LayoutGrid,
  Users,
  ShieldCheck,
};

export function Skills() {
  const [tooltip, setTooltip] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Skills"
          description="Built through karate training, part-time work, and school."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCategories.map((category, catIndex) => {
            const Icon = iconMap[category.icon] ?? LayoutGrid;
            return (
              <Reveal key={category.id} delay={catIndex * 0.06}>
                <div className="h-full rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{category.title}</h3>
                  </div>

                  <StaggerGroup className="mt-6 space-y-5">
                    {category.skills.map((skill) => (
                      <StaggerItem key={skill.name} y={12}>
                        <div
                          className="relative"
                          onMouseEnter={() => setTooltip(skill.name)}
                          onMouseLeave={() => setTooltip(null)}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-medium text-foreground">{skill.name}</p>
                            <span className="shrink-0 text-xs font-medium text-foreground-subtle">
                              {skill.years}+ yrs
                            </span>
                          </div>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border-subtle">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: skill.level / 100 }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                              style={{ transformOrigin: "left" }}
                              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                            />
                          </div>

                          {tooltip === skill.name && (
                            <motion.div
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="shadow-premium absolute left-0 top-full z-10 mt-2 w-64 rounded-xl border border-border-subtle bg-surface p-3 text-xs leading-relaxed text-foreground-muted"
                            >
                              {skill.description}
                            </motion.div>
                          )}
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
