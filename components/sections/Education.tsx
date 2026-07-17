"use client";

import { certifications, education } from "@/data/education";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/Reveal";

export function Education() {
  return (
    <section id="education" className="py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle">Education</span>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-14 sm:grid-cols-2">
          <div>
            {education.map((entry) => (
              <Reveal key={entry.id}>
                <h3 className="font-serif text-2xl italic text-foreground">{entry.school}</h3>
                <p className="mt-2 text-sm font-medium text-primary">{entry.credential}</p>
                <p className="mt-0.5 text-xs text-foreground-subtle">
                  {entry.location} · {entry.startDate} – {entry.endDate}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-foreground-muted">{entry.description}</p>
                <ul className="mt-5 space-y-1.5 border-t border-border-subtle pt-5">
                  {entry.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-2.5 text-sm text-foreground">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div>
            <Reveal delay={0.1}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-subtle">
                Certifications
              </h3>
            </Reveal>
            <StaggerGroup className="mt-5 divide-y divide-border-subtle">
              {certifications.map((cert) => (
                <StaggerItem key={cert.id}>
                  <div className="py-4 first:pt-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-medium text-foreground">{cert.name}</p>
                      <span className="shrink-0 text-xs font-medium text-foreground-subtle">{cert.date}</span>
                    </div>
                    {cert.provider && <p className="mt-0.5 text-xs text-foreground-subtle">{cert.provider}</p>}
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{cert.description}</p>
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
