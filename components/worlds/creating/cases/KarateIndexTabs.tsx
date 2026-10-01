import { StaggerGroup, StaggerItem } from "@/public/animations/Reveal";

// Five staggered manila index-divider tabs standing in for KarateLogCase's
// plain-prose list of app tabs -- real Pendaflex-style hanging-folder tabs,
// each offset up/down in a staircase, clip-path notch cut into the top-left
// corner of each tab like a real index label. Reuses StaggerGroup/StaggerItem
// (public/animations/Reveal.tsx) for the reveal rather than new stagger logic.
// "Unfiltered" gets the burgundy fill the case copy already treats it as the
// standout tab, everything else stays manila.
const TABS = [
  {
    name: "Dashboard",
    desc: "An overview of training, competitions, and mood, all at a glance, pulling recent logs and results into one place instead of digging through every other tab just to see how the last few weeks have gone.",
  },
  {
    name: "Logs",
    desc: "Where every training session gets recorded, so nothing gets lost to memory: sport, drills, intensity, and a note, built to fill out in under a minute right after practice.",
  },
  {
    name: "Comps",
    desc: "Tracks competition results across every tournament entered: placement, division, and date, so progress over a season is actually visible instead of scattered across memory.",
  },
  {
    name: "Profile",
    desc: "Holds personal settings and basic account details: name, belt rank, club, and the login info needed to actually use the rest of the app.",
  },
  {
    name: "Unfiltered",
    desc: "Built around the mental side of the sport, the part most training logs skip. Holds a running mood log, an always-editable “Why I Do It” entry, and an AI chatbot that only answers from real, approved WKF resources.",
  },
];

const OFFSETS = ["mt-0", "mt-6", "mt-0", "mt-6", "mt-0"];

export function KarateIndexTabs() {
  return (
    <StaggerGroup className="flex flex-wrap gap-x-2 gap-y-6 py-2 sm:flex-nowrap" stagger={0.1}>
      {TABS.map((tab, index) => {
        const isUnfiltered = tab.name === "Unfiltered";
        return (
          <StaggerItem key={tab.name} className={`w-[calc(50%-0.5rem)] sm:w-1/5 ${OFFSETS[index]}`}>
            <div
              className={`relative min-h-32 border p-3 shadow-[0_10px_20px_-14px_rgba(0,0,0,0.4)] ${
                isUnfiltered
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-strong bg-manila text-[#241b16]"
              }`}
              style={{
                clipPath: "polygon(0 0, 65% 0, 78% 22%, 100% 22%, 100% 100%, 0 100%)",
              }}
            >
              <span
                className={`font-caption block text-[9px] tracking-wide uppercase ${
                  isUnfiltered ? "text-primary-foreground" : "text-primary"
                }`}
              >
                {tab.name}
              </span>
              <p
                className={`mt-2 text-[11px] leading-snug ${
                  isUnfiltered ? "text-primary-foreground/85" : "text-[#241b16]/75"
                }`}
              >
                {tab.desc}
              </p>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
