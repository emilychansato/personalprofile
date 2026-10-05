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
    desc: "A quick overview of recent training, competition results, and mood, so you can see how things have been going without going through individual entries.",
  },
  {
    name: "Logs",
    desc: "A simple way to record each training session, including the sport, drills, intensity, and a short note. The goal is for it to take less than a minute to fill out after practice.",
  },
  {
    name: "Comps",
    desc: "Connects and syncs with Sportdata and the BC Team calendar to show upcoming competitions, seminars, and other events, along with their dates, locations, and details. You can also track your own competition history, including tournaments, results, placements, and opponents faced, and save upcoming competitions to your personal list.",
  },
  {
    name: "Profile",
    desc: "Holds personal settings and basic account details: name, belt rank, club, and the login info needed to actually use the rest of the app.",
  },
  {
    name: "Unfiltered",
    desc: "Built around the mental side of the sport, the part most training logs skip. Holds a running mood log and an always-editable “Why I Do It” entry, the reason you train, saved somewhere you’ll actually see it again.",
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
