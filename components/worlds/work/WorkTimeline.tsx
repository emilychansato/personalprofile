"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { experience } from "@/data/experience";
import { Reveal, StaggerGroup, StaggerItem } from "@/public/animations/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

// Real chronology only: the three paid roles from data/experience.ts, in
// their own words. The mockups' timeline cards had fabricated per-year
// stats ("Hours Logged: 2,140," "Efficiency: 98.2%") to dress up a
// "creative consultancy" narrative that isn't hers; her real jobs don't
// need dressing up, so this just shows what's actually on file. The
// volunteer karate-instructor role isn't included, that's already told on
// the Karate page, not duplicated here.
const PAID_ROLES = experience.filter(
  (role) => role.id === "ancora" || role.id === "hollyburn" || role.id === "joeys-shipyards"
);

function RoleCard({ role }: { role: (typeof PAID_ROLES)[number] }) {
  const current = role.endDate.toLowerCase() === "current";
  return (
    <div
      className={cn(
        "relative flex flex-col border p-8",
        current ? "border-foreground bg-foreground text-background" : "border-border-strong bg-background"
      )}
    >
      <div
        className={cn(
          "font-caption absolute -top-3 left-6 px-3 py-1 text-[9px] tracking-widest uppercase",
          current ? "bg-foreground text-background" : "bg-primary text-primary-foreground"
        )}
      >
        {role.startDate}-{role.endDate}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className={cn("font-caption text-[10px] tracking-widest uppercase", current ? "text-background/60" : "text-primary")}>
          {current ? "Current" : "Archived"}
        </span>
        {current && (
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="font-caption text-[9px] text-background/60 uppercase">Active</span>
          </span>
        )}
      </div>

      <h3 className={cn("font-serif mt-4 text-2xl italic", current ? "text-background" : "text-foreground")}>{role.role}</h3>
      <p className={cn("font-caption mt-1 text-[10px]", current ? "text-background/60" : "text-foreground-subtle")}>
        {role.organization} · {role.location}
      </p>

      <p className={cn("mt-6 text-sm leading-relaxed", current ? "text-background/80" : "text-foreground-muted")}>
        {role.description}
      </p>

      {/* Ref.32 — pacing: each achievement lands as its own beat instead of
          the whole list appearing at once. */}
      <StaggerGroup className="mt-6 space-y-2" stagger={0.06}>
        {role.achievements.map((achievement) => (
          <StaggerItem key={achievement} y={10}>
            <div className={cn("flex items-start gap-2 text-sm leading-relaxed", current ? "text-background/70" : "text-foreground-muted")}>
              <span aria-hidden className={current ? "text-background/40" : "text-primary"}>
                ·
              </span>
              {achievement}
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {role.tags.map((tag) => (
          <span
            key={tag}
            className={cn(
              "font-caption px-2 py-1 text-[9px] uppercase",
              current ? "bg-background/10 text-background/80" : "border border-border-strong text-foreground-subtle"
            )}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

// An original character design (round ears, muzzle, tail) -- not modeled
// on any existing copyrighted character. Two poses: standing (landed) and
// tucked into a ball (mid-air), the second one rendered inside a wrapper
// that spins the whole character a full rotation, so a hop between panels
// reads as an actual tuck-and-flip instead of just limbs waving.
function TimelineBuddy({ jumping }: { jumping: boolean }) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden>
      {jumping ? (
        <>
          {/* tail, wrapped tight around the tucked body */}
          <path d="M24 22 Q30 21 27 15 Q25 12 21 14" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* legs, tucked under */}
          <path d="M14 24 Q12 29 17 30" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M22 24 Q24 29 19 30" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* body, curled into a ball */}
          <circle cx="18" cy="20" r="7" className="fill-primary" />
          {/* arms, wrapped around knees */}
          <path d="M12 18 Q10 24 16 25" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M24 18 Q26 24 20 25" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* ears */}
          <circle cx="11.5" cy="10" r="3.6" className="fill-primary" />
          <circle cx="24.5" cy="10" r="3.6" className="fill-primary" />
          <circle cx="11.5" cy="10" r="1.6" className="fill-background-alt" />
          <circle cx="24.5" cy="10" r="1.6" className="fill-background-alt" />
          {/* head, chin tucked toward knees */}
          <circle cx="18" cy="12.5" r="7" className="fill-primary" />
          <ellipse cx="18" cy="15" rx="4.2" ry="3.2" className="fill-background-alt" />
          <circle cx="15.8" cy="11.6" r="0.9" className="fill-background-alt" />
          <circle cx="20.2" cy="11.6" r="0.9" className="fill-background-alt" />
          <circle cx="16.8" cy="15.2" r="0.6" fill="var(--primary)" />
          <circle cx="19.2" cy="15.2" r="0.6" fill="var(--primary)" />
        </>
      ) : (
        <>
          {/* tail, curls behind the body */}
          <path d="M23 25 Q29 27 28 21 Q27 16 22 17" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* legs */}
          <path d="M15 26 L12 33" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M21 26 L23 33" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
          {/* body */}
          <ellipse cx="18" cy="21" rx="6.5" ry="7" className="fill-primary" />
          {/* arms */}
          <path d="M12 20 L7 24" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M24 20 L29 24" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
          {/* ears */}
          <circle cx="10.5" cy="9" r="4" className="fill-primary" />
          <circle cx="25.5" cy="9" r="4" className="fill-primary" />
          <circle cx="10.5" cy="9" r="1.8" className="fill-background-alt" />
          <circle cx="25.5" cy="9" r="1.8" className="fill-background-alt" />
          {/* head */}
          <circle cx="18" cy="11" r="7.5" className="fill-primary" />
          {/* muzzle */}
          <ellipse cx="18" cy="13.5" rx="4.5" ry="3.5" className="fill-background-alt" />
          <circle cx="15.6" cy="10.3" r="1" className="fill-background-alt" />
          <circle cx="20.4" cy="10.3" r="1" className="fill-background-alt" />
          <circle cx="16.7" cy="13.8" r="0.7" fill="var(--primary)" />
          <circle cx="19.3" cy="13.8" r="0.7" fill="var(--primary)" />
          <path d="M17 15.3 Q18 16 19 15.3" stroke="var(--primary)" strokeWidth="0.8" strokeLinecap="round" fill="none" />
        </>
      )}
    </svg>
  );
}

// A placeholder character (a minimal line-art figure, swap for a real
// illustration whenever one exists) that rides the same rail as the dots.
// Legs splay out mid-jump and tuck in when landed -- a cheap but effective
// "hop" read using only two poses, no sprite sheet needed.
//
// Its vertical position is driven by the same scrollYProgress that scales
// the rail below, but through a *stepped* transform instead of a
// continuous one -- input breakpoints hold flat around each dot's position
// and only move during a short window between them, so it reads as landing
// on each panel and pausing there, not sliding smoothly the whole way. The
// spring wrapping that stepped value is what gives each hop its overshoot.
function useBuddyPosition(scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"], dotYPositions: number[]) {
  const n = dotYPositions.length;
  const input: number[] = [];
  const output: number[] = [];

  if (n > 0) {
    const jumpWidth = 0.06;
    for (let i = 0; i < n; i++) {
      const center = n === 1 ? 0.5 : i / (n - 1);
      const holdStart = i === 0 ? 0 : center - jumpWidth / 2;
      const holdEnd = i === n - 1 ? 1 : center + jumpWidth / 2;
      input.push(Math.max(0, holdStart), Math.min(1, holdEnd));
      output.push(dotYPositions[i], dotYPositions[i]);
    }
  }

  const rawY = useTransform(scrollYProgress, input.length ? input : [0, 1], output.length ? output : [0, 0]);
  return useSpring(rawY, { stiffness: 300, damping: 20, mass: 0.6 });
}

// What makes it "the chronology": an accent rail runs down the left edge,
// its height tied to scroll progress via useScroll/useTransform (scaleY
// 0 -> 1, transform-origin top) so it draws itself in as you scroll past
// each job, plus a dot at each card marking its point on the line. Distinct
// from Creating's ScrollStack (which pins and scales cards on top of each
// other) — this keeps every card fully visible and independently readable.
export function WorkTimeline() {
  const reducedMotion = usePrefersReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [dotYPositions, setDotYPositions] = useState<number[]>([]);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.75", "end 0.4"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const buddyY = useBuddyPosition(scrollYProgress, dotYPositions);
  const [jumping, setJumping] = useState(false);
  // Increments by a full turn each time a hop starts, never resets to 0 --
  // animating 0deg -> 360deg -> 0deg would visibly snap backward at the end
  // of every flip. Always incrementing forward (0 -> 360 -> 720 -> ...)
  // means the spin only ever continues in the same direction.
  const [spinTarget, setSpinTarget] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!railRef.current) return;
      const railTop = railRef.current.getBoundingClientRect().top + window.scrollY;
      setDotYPositions(
        dotRefs.current.map((el) => (el ? el.getBoundingClientRect().top + window.scrollY - railTop : 0))
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    // Flip to the tucked pose for a beat whenever the spring is still
    // catching up to its target, i.e. mid-hop between two dots -- and on
    // the rising edge (jump just started), add another full turn to the
    // spin target so the wrapper below rotates through an actual flip.
    const unsubscribe = buddyY.on("change", () => {
      const nowJumping = Math.abs(buddyY.getVelocity()) > 40;
      setJumping((wasJumping) => {
        if (nowJumping && !wasJumping) setSpinTarget((t) => t + 360);
        return nowJumping;
      });
    });
    return unsubscribe;
  }, [buddyY]);

  return (
    <section className="border-t border-border-subtle bg-background-alt py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-strong pb-4">
            <span className="font-caption text-[11px] text-primary">The Chronology</span>
            <span className="font-caption text-[10px] text-foreground-subtle">2022-Present</span>
          </div>
        </Reveal>

        <div ref={railRef} className="relative mt-6 pl-10 sm:pl-14">
          {!reducedMotion && (
            <>
              <div className="absolute top-2 bottom-2 left-3 w-px bg-border-strong sm:left-5" aria-hidden />
              <motion.div
                className="absolute top-2 left-3 w-px origin-top bg-primary sm:left-5"
                style={{ scaleY: railScale, height: "calc(100% - 1rem)" }}
                aria-hidden
              />
              {dotYPositions.length > 0 && (
                // Centered directly on the rail line (same left-3/left-5
                // position as the line itself, via x:"-50%") rather than a
                // large negative offset -- that offset only stayed on
                // screen because the desktop sidebar pushes the whole page
                // right; on mobile, where there's no sidebar, it landed at
                // a negative x and rendered off the left edge entirely.
                <motion.div
                  className="pointer-events-none absolute left-3 z-10 sm:left-5"
                  style={{ top: buddyY, y: "-40%" }}
                >
                  <motion.div
                    animate={{ rotate: spinTarget }}
                    transition={{ duration: 0.5, ease: [0.34, 1.1, 0.64, 1] }}
                  >
                    <TimelineBuddy jumping={jumping} />
                  </motion.div>
                </motion.div>
              )}
            </>
          )}

          <div className="space-y-16">
            {PAID_ROLES.map((role, index) => {
              const current = role.endDate.toLowerCase() === "current";
              return (
                <Reveal key={role.id} delay={index * 0.06}>
                  <div className="relative">
                    <span
                      ref={(el) => {
                        dotRefs.current[index] = el;
                      }}
                      className={cn(
                        "absolute top-8 -left-10 h-2.5 w-2.5 rounded-full border-2 sm:-left-14",
                        current ? "border-primary bg-primary" : "border-border-strong bg-background-alt"
                      )}
                      aria-hidden
                    />
                    <RoleCard role={role} />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkTimeline;
