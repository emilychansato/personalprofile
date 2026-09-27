import { awards } from "@/data/awards";
import { highlights } from "@/data/highlights";
import type { World, WorldsPreviewTile } from "@/types";

// Which existing award/highlight ids belong to each world's "The Record" / "Deeper"
// data — reused directly rather than duplicated by hand.
// `year` fields are display strings ("2022, 2025 & 2026"), not sortable dates —
// pull the first 4-digit year out for chronological ordering.
function firstYear(year: string): number {
  return parseInt(year.match(/\d{4}/)?.[0] ?? "0", 10);
}

const KARATE_AWARD_IDS = [
  "national-champion",
  "national-medallist",
  "pan-am",
  "provincial-champion",
  "bc-winter-games",
  "canada-open",
];

const CREATING_AWARD_IDS = ["prosper-vancouver"];

// Ordered so a recruiter/business-audience skim front-loads the strongest
// external-validation content first: Speaking (a named, judged, dollar-
// valued award alongside real executives) and Creating (shipped, revenue-
// generating projects) read as the most immediately impressive to that
// audience, ahead of Karate (elite-athlete discipline, a different kind of
// impressive) and Work (reliability, the grounding coda rather than the
// opener). School stays last of the real worlds since it's still a draft.
export const worlds: World[] = [
  {
    slug: "speaking",
    number: "01",
    label: "Speaking",
    kicker: "Resonance",
    title: "01 Speaking:",
    subtitle: "The Stage",
    status: "published",
    summary: "One year ago today, if you told me I'd speak in front of 1000+ business leaders, I'd say you were lying.",
    video: {
      heading: "Watch",
      youtubeId: "ljICGYYbBBY",
      title: "Oratory Student Speech: Emily Chan-Sato",
      caption:
        "A one-minute speech for JA British Columbia's Oratory & Presentation Skills Award, given at the Business Laureates of BC Hall of Fame Gala.",
    },
    takeaways: {
      heading: "Takeaways",
      points: [
        "Practice, practice, practice, until you're reciting it in your sleep.",
        "Learned this from the backstage staff right before my speech: DON'T LOCK YOUR KNEES!",
      ],
    },
  },
  {
    slug: "creating",
    number: "02",
    label: "Creating",
    kicker: "Ideas",
    title: "The Studio",
    status: "published",
    summary:
      "Side quests: a youth trial-day platform [5-day capstone project, from Western Ivey Summer Program], a philosophy deck born from Junior Achievement BC, and a training log mixing my world of karate with learning to code. More to come!",
    // Only real, confirmed data goes here — no invented projects, dates, or
    // results. Prosper Vancouver is the one award on file for this world;
    // Story and Deeper stay unwritten until there's real material for them.
    record: {
      heading: "The Record",
      intro: "Not much on the record yet: one finals finish, and the rest of this chapter is still being written.",
      stats: [{ label: "Competition Finals", value: "1×" }],
      rows: awards.filter((award) => CREATING_AWARD_IDS.includes(award.id)),
    },
    // The old "Short Version, For Now" story stub is gone — the archive
    // cards (CreatingArchive) now carry real, confirmed narrative for all
    // three projects, so the self-aware placeholder is redundant.
    takeaways: {
      heading: "Takeaways",
      points: [
        "If you want to get it done, just lock in. Karate OS went from a random idea to a working web app in one Saturday morning!",
        "I learned you have to build something you're actually passionate about. Then it stops feeling like work and starts feeling genuinely fun, and that's exactly where you're most likely to succeed.",
      ],
    },
  },
  {
    slug: "karate",
    number: "03",
    label: "Karate",
    kicker: "Discipline",
    title: "The Dojo",
    status: "published",
    summary: "Five years on Team Canada, three national titles, and a lifetime of memories.",
    record: {
      heading: "The Record",
      intro:
        "Five years on the national roster, three national titles, and results that span two continents.",
      stats: [
        { label: "National Titles", value: "3×" },
        { label: "National Medals", value: "5×" },
        { label: "Canada Open Titles", value: "5×" },
        { label: "Provincial Titles", value: "4×" },
        { label: "International Placements", value: "2×" },
      ],
      rows: awards.filter((award) => KARATE_AWARD_IDS.includes(award.id)),
    },
    story: {
      heading: "What Karate Gave Me",
      // paragraphs[0] left as "" on purpose -- KarateStory renders that slot
      // as a big pull-quote-style opener (see paragraphs[0] && ... in
      // KarateStory.tsx), styled differently from paragraphs[1]. An empty
      // string skips that block entirely without shifting the real
      // Canada/Mexico City/Asunción paragraph into the wrong slot/style.
      // The Canada paragraph is grounded in confirmed facts (Team Canada
      // since 2022, Pan-Am appearances, an upcoming Costa Rica competition
      // Aug 2026). The old volunteering paragraph was cut entirely, not
      // something she wants to talk about right now.
      paragraphs: [
        "",
        "Competing for Canada took me further than I expected: Richmond, British Columbia; St. John's, Newfoundland and Labrador; Edmonton, Alberta; Quebec; Montreal; Mexico City; Asunción, Paraguay; and San José, Costa Rica, with Kraków, Poland next this October. Standing across the mat from someone who grew up on the other side of the world, training in a completely different version of this sport, taught me more than winning ever did.",
      ],
    },
    // PLACEHOLDER — same as Speaking's: design scaffolding only, not real
    // content. Replace before this ships (Emily gave a real answer for one
    // of these in conversation — "sometimes quitting is essential to remind
    // you how much you love it" — but asked for the whole section to stay
    // placeholder for now while she decides on the rest).
    takeaways: {
      heading: "Takeaways",
      points: [
        "[ PLACEHOLDER: replace with a real takeaway from Karate ]",
        "[ PLACEHOLDER: replace with a real takeaway from Karate ]",
        "[ PLACEHOLDER: replace with a real takeaway from Karate ]",
      ],
    },
    deeper: {
      heading: "The Journey",
      intro: "A chronological look back, from the first Canada Open to the third national title.",
      timeline: highlights
        .filter((h) => h.category === "Karate")
        .slice()
        .sort((a, b) => firstYear(a.year) - firstYear(b.year)),
    },
  },
  {
    slug: "work",
    number: "04",
    label: "Work",
    kicker: "Stewardship",
    title: "The Workplace",
    subtitle: "The Shift",
    status: "published",
    summary: "First job at 13 (dishwasher). 1400+ paid hours and nearly $30k earned since.",
  },
  {
    slug: "school",
    number: "05",
    label: "School",
    kicker: "Curiosity",
    title: "The Classroom",
    subtitle: "Coming soon",
    status: "draft",
    summary: "Coming soon.",
  },
];

export const momentsPreview: WorldsPreviewTile = {
  slug: "moments",
  number: "06",
  label: "Moments",
  kicker: "Off the record.",
  summary: "A collection of moments from in between everything else.",
  status: "published",
};

export function getWorld(slug: string) {
  return worlds.find((world) => world.slug === slug);
}
