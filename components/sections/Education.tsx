"use client";

import { Award, Download, GraduationCap, ShieldCheck } from "lucide-react";
import { certifications, education } from "@/data/education";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading eyebrow="Education" title="Currently in Grade 11" />

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            {education.map((entry) => (
              <Reveal key={entry.id}>
                <div className="relative rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground">{entry.school}</h3>
                      <p className="mt-1 text-sm font-medium text-primary">{entry.credential}</p>
                      <p className="mt-0.5 text-xs text-foreground-subtle">
                        {entry.location} · {entry.startDate} – {entry.endDate}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-foreground-muted">{entry.description}</p>
                  <div className="mt-5 space-y-2 border-t border-border-subtle pt-5">
                    {entry.achievements.map((achievement) => (
                      <div key={achievement} className="flex items-center gap-2.5 text-sm text-foreground">
                        <Award className="h-3.5 w-3.5 shrink-0 text-primary" />
                        {achievement}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div>
            <Reveal delay={0.1}>
              <h3 className="font-display text-xl font-semibold text-foreground">Certifications</h3>
            </Reveal>
            <StaggerGroup className="mt-6 space-y-4">
              {certifications.map((cert) => (
                <StaggerItem key={cert.id}>
                  <div className="group rounded-2xl border border-border-subtle bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-premium">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{cert.name}</p>
                          {cert.provider && <p className="text-xs text-foreground-subtle">{cert.provider}</p>}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary">
                        {cert.date}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{cert.description}</p>
                    <div className="mt-4 flex items-center gap-2 text-xs font-medium text-foreground-subtle">
                      <Download className="h-3.5 w-3.5" />
                      Certificate on file
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
