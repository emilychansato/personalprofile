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

export const worlds: World[] = [
  {
    slug: "speaking",
    number: "01",
    label: "Speaking & Leadership",
    kicker: "Resonance",
    title: "01 Speaking & Leadership:",
    subtitle: "The Stage",
    status: "published",
    summary: "One year ago today, if you told me I'd speak in front of 1000+ business leaders, I'd say you were lying.",
    video: {
      heading: "Watch",
      youtubeId: "ljICGYYbBBY",
      title: "Oratory Student Speech — Emily Chan-Sato",
      caption:
        "A one-minute speech for JA British Columbia's Oratory & Presentation Skills Award, given at the Business Laureates of BC Hall of Fame Gala.",
    },
    // PLACEHOLDER — layout/design scaffolding only, not real content.
    // Emily asked for bracketed placeholders here specifically so the
    // Takeaways section's design is visible before real answers exist —
    // replace every bullet with an actual reflection before this ships.
    takeaways: {
      heading: "Takeaways",
      points: [
        "[ PLACEHOLDER — replace with a real takeaway from Speaking & Leadership ]",
        "[ PLACEHOLDER — replace with a real takeaway from Speaking & Leadership ]",
        "[ PLACEHOLDER — replace with a real takeaway from Speaking & Leadership ]",
      ],
      // Emily's own line — she asked to write this herself rather than
      // have one drafted for her.
      mantra: "[ PLACEHOLDER — your own mantra/line goes here ]",
    },
  },
  {
    slug: "karate",
    number: "02",
    label: "Karate",
    kicker: "Discipline",
    title: "The Dojo",
    subtitle: "The Art of Showing Up",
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
      // DRAFT — first pass, grounded only in confirmed facts (Team Canada since 2022,
      // 3x national champion, Canada Open since 2018, Pan-Am in Mexico City & Asunción,
      // 3 years as a volunteer assistant instructor). Written for Emily to edit, revise,
      // or replace with her own specific memories — not asserted as her voice yet.
      paragraphs: [
        "Karate is the first thing that taught me discipline isn't a mood — it's something you show up for on the mornings you don't feel like it. Long before any of the titles, it was just repetition: the same stances, the same drills, the same small corrections, over and over, until they stopped feeling like corrections and started feeling like mine.",
        "Competing for Canada took me further than I expected — not just to Richmond and St. John's and Edmonton, but to Mexico City and Asunción, standing on a mat across from athletes who grew up on the other side of the world with a completely different relationship to this sport. Winning there mattered, but so did realizing how much bigger the sport was than the version of it I'd trained in back home.",
        "Somewhere in the last few years, I started showing up on the other side of the room too — three years as a volunteer assistant instructor at the academy that trained me, helping run the classes I used to sit through as a beginner. Teaching it back to someone younger taught me more about what I'd actually learned than winning ever did.",
      ],
      pullQuote: "Discipline isn't a mood — it's something you show up for.",
    },
    // PLACEHOLDER — same as Speaking's: design scaffolding only, not real
    // content. Replace before this ships (Emily gave a real answer for one
    // of these in conversation — "sometimes quitting is essential to remind
    // you how much you love it" — but asked for the whole section to stay
    // placeholder for now while she decides on the rest).
    takeaways: {
      heading: "Takeaways",
      points: [
        "[ PLACEHOLDER — replace with a real takeaway from Karate ]",
        "[ PLACEHOLDER — replace with a real takeaway from Karate ]",
        "[ PLACEHOLDER — replace with a real takeaway from Karate ]",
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
    number: "03",
    label: "Work",
    kicker: "Stewardship",
    title: "The Workplace",
    subtitle: "The Shift",
    status: "published",
    summary: "First job at 13 (dishwasher lol), 1400+ hours and nearly $30k earned since.",
  },
  {
    slug: "creating",
    number: "04",
    label: "Creating",
    kicker: "Ideas",
    title: "The Studio",
    status: "published",
    summary: "Case competitions, projects born from Junior Achievement BC, event hosting, and more.",
    // Only real, confirmed data goes here — no invented projects, dates, or
    // results. Prosper Vancouver is the one award on file for this world;
    // Story and Deeper stay unwritten until there's real material for them.
    record: {
      heading: "The Record",
      intro: "Not much on the record yet — one finals finish, and the rest of this chapter is still being written.",
      stats: [{ label: "Competition Finals", value: "1×" }],
      rows: awards.filter((award) => CREATING_AWARD_IDS.includes(award.id)),
    },
    // Deliberately short and self-aware rather than invented — there isn't
    // enough confirmed material yet for real reflective narrative the way
    // Karate's Story section has. Says only what's true, flags the rest as
    // unwritten instead of guessing at how it felt.
    story: {
      heading: "The Short Version, For Now",
      paragraphs: [
        "Here's what's actually true: there's a Junior Achievement program in here, a handful of presentations, a few projects I built, and a Prosper Vancouver final that still catches me off guard when I think about it.",
        "The part where I explain what any of that actually felt like isn't written yet. Didn't want to fake it just to fill the space.",
      ],
      pullQuote: "Still figuring out how to tell this one.",
    },
    // PLACEHOLDER — same rule as above: design scaffolding only.
    takeaways: {
      heading: "Takeaways",
      points: [
        "[ PLACEHOLDER — replace with a real takeaway from Creating ]",
        "[ PLACEHOLDER — replace with a real takeaway from Creating ]",
        "[ PLACEHOLDER — replace with a real takeaway from Creating ]",
      ],
    },
  },
  {
    slug: "school",
    number: "05",
    label: "School",
    kicker: "Curiosity",
    title: "The Classroom",
    subtitle: "Coming soon",
    status: "draft",
    summary: "Balancing national-level sport with a full course load, languages, and curiosity.",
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
