import type { ArchivePhoto, JourneyEntry, KarateStat } from "@/types/karate";

// Grayscale stock placeholders — swap each `src` for a real photo later,
// the seed only exists to keep placeholders visually distinct from each other.
function placeholder(seed: string, w = 900, h = 1200) {
  return `https://picsum.photos/seed/karate-${seed}/${w}/${h}?grayscale`;
}

export const karateStats: KarateStat[] = [
  {
    id: "national-titles",
    label: "National Titles",
    value: 3,
    suffix: "×",
    photo: placeholder("stat-national-titles"),
    breakdown: [
      {
        year: 2022,
        competition: "Canadian National Championships",
        location: "St. John's, Newfoundland and Labrador",
        result: "Gold Medal",
        photo: placeholder("national-2022"),
        reflection: "2022 marked my first national title and the beginning of my time representing Canada.",
      },
      {
        year: 2025,
        competition: "Canadian National Championships",
        location: "Richmond, British Columbia",
        result: "Gold Medal",
        photo: placeholder("national-2025"),
      },
      {
        year: 2026,
        competition: "Canadian National Championships",
        location: "Edmonton, Alberta",
        result: "Gold Medal",
        photo: placeholder("national-2026"),
      },
    ],
  },
  {
    id: "national-medals",
    label: "National Medals",
    value: 5,
    suffix: "×",
    photo: placeholder("stat-national-medals"),
    breakdown: [
      {
        year: 2022,
        competition: "Canadian National Championships",
        location: "St. John's, Newfoundland and Labrador",
        result: "Gold Medal",
      },
      {
        year: 2023,
        competition: "Canadian National Championships",
        location: "Laval, Quebec",
        result: "Bronze Medal",
      },
      {
        year: 2024,
        competition: "Canadian National Championships",
        location: "Laval, Quebec",
        result: "Bronze Medal",
      },
      {
        year: 2025,
        competition: "Canadian National Championships",
        location: "Richmond, British Columbia",
        result: "Gold Medal",
      },
      {
        year: 2026,
        competition: "Canadian National Championships",
        location: "Edmonton, Alberta",
        result: "Gold Medal",
      },
    ],
  },
  {
    id: "canada-open",
    label: "Canada Open Titles",
    value: 5,
    suffix: "×",
    photo: placeholder("stat-canada-open"),
    breakdown: [2018, 2019, 2022, 2023, 2024].map((year) => ({
      year,
      competition: "Canada Open",
      location: "Richmond, British Columbia",
      result: "Gold Medal",
      ...(year === 2018 && {
        photo: placeholder("canada-open-2018"),
        reflection: "2018 was my first Canada Open title, and my first taste of what winning consistently could feel like.",
      }),
    })),
  },
  {
    id: "provincial-titles",
    label: "Provincial Titles",
    value: 4,
    suffix: "×",
    photo: placeholder("stat-provincial-titles"),
    breakdown: [2020, 2022, 2023, 2024].map((year) => ({
      year,
      competition: "BC Provincial Championships",
      location: "Richmond, British Columbia",
      result: "Gold Medal",
    })),
  },
  {
    id: "international-appearances",
    label: "International Placements",
    value: 2,
    suffix: "×",
    photo: "/worlds/international/04e4a7e8-d153-4432-9636-5fc1b108a6b5.JPG",
    breakdown: [
      {
        year: 2022,
        competition: "PKF Junior Pan American Championships",
        location: "Mexico City, Mexico",
        result: "Bronze Medal",
        photo: "/worlds/international/IMG_2576.jpg",
        reflection:
          "Mexico City was the first time I competed against athletes who'd trained under a completely different system. Winning there mattered less than realizing how much bigger the sport was.",
      },
      {
        year: 2025,
        competition: "PKF Junior Pan American Championships",
        location: "Asunción, Paraguay",
        result: "5th Place",
        photo: "/worlds/international/2026 asuncion.JPG",
      },
    ],
  },
];

export const journeyEntries: JourneyEntry[] = [
  {
    year: 2015,
    title: "First Stripe",
    era: "beginnings",
    // Photo placement is provisional — Emily's photos aren't matched to their
    // real moments yet and titles/years will be corrected once she does.
    photo: "/worlds/karate/timeline-2.jpg",
    galleryText: "2015: First Stripe",
  },
  {
    year: 2015,
    title: "Still a White Belt",
    era: "beginnings",
    photo: "/worlds/karate/timeline-1.jpg",
    galleryText: "2015: Still a White Belt",
  },
  {
    year: 2016,
    title: "First Competition",
    era: "beginnings",
    photo: "/worlds/karate/timeline-3.jpg",
    galleryText: "2016: First Competition",
  },
  {
    year: 2017,
    title: "Trained in Japan for the Summer",
    era: "beginnings",
    photo: "/worlds/karate/timeline-4.jpg",
    galleryText: "2017: Trained in Japan",
  },
  {
    year: 2018,
    title: "Orange Belt",
    era: "beginnings",
    photo: "/worlds/karate/timeline-5.jpg",
    galleryText: "2018: Orange Belt",
  },
  {
    year: 2019,
    title: "First Win at the Canada Open",
    era: "beginnings",
    photo: "/worlds/karate/timeline-6.jpg",
    galleryText: "2019: First Canada Open Win",
  },
  {
    year: 2022,
    title: "First Year on the BC Team",
    era: "national-team",
    photo: "/worlds/karate/timeline-7.jpg",
    galleryText: "2022: BC Team",
  },
  {
    year: 2022,
    title: "First National Championship Title",
    location: "St. John's, NL",
    era: "national-team",
    photo: placeholder("journey-2022-nationals"),
    galleryText: "2022: National Champion",
  },
  {
    year: 2022,
    title: "PKF Junior Pan American Championships",
    location: "Mexico City (Bronze)",
    era: "international",
    // Was the real photo under the 2025 Asunción entry below -- moved here
    // per feedback, since it's actually from the 2022 Mexico City trip.
    photo: "/worlds/karate/timeline-9.jpg",
    galleryText: "2022: Mexico City",
  },
  {
    year: 2023,
    title: "Bronze Medalist",
    era: "national-team",
    photo: placeholder("journey-2023-bronze"),
    galleryText: "2023: Bronze Medalist",
  },
  {
    year: 2024,
    title: "Bronze Medalist",
    era: "national-team",
    photo: placeholder("journey-2024-bronze"),
    galleryText: "2024: Bronze Medalist",
  },
  {
    year: 2024,
    title: "Four-Time BC Provincial Champion",
    location: "2020, 2022-2024",
    era: "national-team",
    photo: "/worlds/karate/timeline-8.jpg",
    galleryText: "2024: 4× Provincial",
  },
  {
    year: 2025,
    title: "Second National Championship Title",
    location: "Richmond, BC",
    era: "national-team",
    photo: placeholder("journey-2025-nationals", 800, 600),
    galleryText: "2025: 2× National Champion",
  },
  {
    year: 2025,
    title: "PKF Junior Pan American Championships",
    location: "Asunción, Paraguay (5th place)",
    era: "international",
    // Its real photo (timeline-9.jpg) moved to the new 2022 Mexico City
    // entry above -- that's actually where it's from. Placeholder until a
    // real Asunción photo is matched in.
    photo: placeholder("journey-2025-asuncion"),
    galleryText: "2025: Asunción",
  },
  {
    year: 2026,
    title: "Third National Championship Title",
    location: "Edmonton, AB",
    era: "national-team",
    // More photos still coming — keep the placeholder until timeline-10 arrives.
    photo: placeholder("journey-2026-nationals", 800, 600),
    galleryText: "2026: 3× National Champion",
  },
];

// public/worlds/{folder}/{slug}-{1..count}.{jpg,png} — bulk photo dumps, not
// yet sorted into specific moments/subcategories. `pngIndices` covers the
// rare file that came in as a native PNG; everything else is JPG (several
// converted from HEIC on the way in).
function realPhotoSet(
  category: ArchivePhoto["category"],
  folder: string,
  slug: string,
  count: number,
  pngIndices: Set<number> = new Set(),
  // Indices renamed or removed from disk since this set was generated --
  // skipped so the grid doesn't render a broken <img> for a file that no
  // longer exists under its sequential name. Renamed-to-descriptive files
  // get their own hand-added entry below instead, with a real caption.
  excludeIndices: Set<number> = new Set()
): ArchivePhoto[] {
  return Array.from({ length: count }, (_, i): ArchivePhoto | null => {
    const n = i + 1;
    if (excludeIndices.has(n)) return null;
    const ext = pngIndices.has(n) ? "png" : "jpg";
    return {
      id: `${slug}-${n}`,
      src: `/worlds/${folder}/${slug}-${n}.${ext}`,
      alt: `${category} photo ${n}`,
      category,
      subcategory: category,
    };
  }).filter((entry): entry is ArchivePhoto => entry !== null);
}

export const archivePhotos: ArchivePhoto[] = [
  ...realPhotoSet("Competition", "competition", "competition", 11, new Set(), new Set([5, 6, 8, 10, 11])),
  ...realPhotoSet("International", "international", "international", 8, new Set(), new Set([2, 6])),
  ...realPhotoSet(
    "Behind the Mat",
    "behind-the-mat",
    "behind-the-mat",
    25,
    new Set(),
    new Set([2, 3, 8, 9, 11, 13, 15, 19, 20])
  ),
  ...realPhotoSet("Beginnings", "beginnings", "beginnings", 39, new Set([14, 39]), new Set([22, 26])),
  // Extra photos found sitting in the same folders under their original
  // camera filenames, not yet part of the sequential -N sets above.
  {
    id: "competition-extra-1",
    // Converted from IMG_5114.HEIC — the same file also sat in
    // international/ under an identical name/hash; only kept here to avoid
    // showing the exact same photo twice under two different categories.
    src: "/worlds/competition/IMG_5114.jpg",
    alt: "Competition photo",
    category: "Competition",
    subcategory: "Competition",
  },
  {
    id: "international-extra-1",
    src: "/worlds/international/IMG_2576.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-3",
    src: "/worlds/international/IMG_5205.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-4",
    src: "/worlds/international/IMG_5219.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-2",
    src: "/worlds/international/a7b984fd-7c91-4d58-a95c-d70e4b7442d6.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "behind-the-mat-extra-1",
    src: "/worlds/behind-the-mat/IMG_5074.JPG",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
  },
  {
    id: "behind-the-mat-extra-2",
    src: "/worlds/behind-the-mat/IMG_5818.JPG",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
  },
  {
    id: "beginnings-extra-1",
    src: "/worlds/beginnings/IMG_7434.JPG",
    alt: "Beginnings photo",
    category: "Beginnings",
    subcategory: "Beginnings",
  },
  // Newly uploaded — IMG_1893 and IMG_2082 came in as HEIC (not universally
  // browser-supported) and were converted to JPG on the way in via
  // heic-convert; the original .HEIC files are left alongside on disk.
  {
    id: "beginnings-extra-2",
    src: "/worlds/beginnings/IMG_1893.jpg",
    alt: "Beginnings photo",
    category: "Beginnings",
    subcategory: "Beginnings",
  },
  {
    id: "beginnings-extra-3",
    src: "/worlds/beginnings/IMG_2082.jpg",
    alt: "Beginnings photo",
    category: "Beginnings",
    subcategory: "Beginnings",
  },
  {
    id: "competition-extra-3",
    src: "/worlds/competition/IMG_3936 (1).JPG",
    alt: "Competition photo",
    category: "Competition",
    subcategory: "Competition",
  },
  // Newly uploaded — ten more International photos under their original
  // camera-export UUID filenames.
  {
    id: "international-extra-5",
    src: "/worlds/international/12458a96-ab48-435e-b47c-52f7ba938e01.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-7",
    src: "/worlds/international/2bb3b6c8-3e83-4512-bde3-de8aae5a7952.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-8",
    src: "/worlds/international/3360882e-943c-4610-98f7-dc379bfbb2da.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-9",
    src: "/worlds/international/3ce968ab-9c76-4e8c-8555-465accbde8b2.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-10",
    src: "/worlds/international/41d93304-ae6d-4cd8-8464-300b4c4968bf.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-11",
    src: "/worlds/international/9d64dcf5-ff71-4de4-b540-569cebf010a3.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-13",
    src: "/worlds/international/cbd2853e-f58d-4fee-8b0c-b2fd1b45a8fc.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-14",
    src: "/worlds/international/cea9c019-33da-4d64-a615-3c37f46d4f10.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  // Newly uploaded — second batch.
  {
    id: "beginnings-extra-4",
    src: "/worlds/beginnings/IMG_8659.JPG",
    alt: "Beginnings photo",
    category: "Beginnings",
    subcategory: "Beginnings",
  },
  {
    id: "beginnings-extra-5",
    src: "/worlds/beginnings/IMG_8661.JPG",
    alt: "Beginnings photo",
    category: "Beginnings",
    subcategory: "Beginnings",
  },
  {
    id: "behind-the-mat-extra-4",
    src: "/worlds/behind-the-mat/IMG_5821.JPG",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
  },
  {
    id: "competition-extra-4",
    src: "/worlds/competition/IMG_5451.JPG",
    alt: "Competition photo",
    category: "Competition",
    subcategory: "Competition",
  },
  {
    id: "competition-extra-5",
    src: "/worlds/competition/451458dd-e5f6-4717-bb8b-ee538b276c98.JPG",
    alt: "Competition photo",
    category: "Competition",
    subcategory: "Competition",
  },
  // 02384423... and ae5ec0b9... each also sat in international/ under an
  // identical name/hash -- same duplicate-avoidance convention as the
  // IMG_5114 case above, kept under Competition only.
  {
    id: "competition-extra-6",
    src: "/worlds/competition/02384423-fea0-422f-a9e0-3c0ed4b5a336.JPG",
    alt: "Competition photo",
    category: "Competition",
    subcategory: "Competition",
  },
  {
    id: "competition-extra-7",
    src: "/worlds/competition/ae5ec0b9-244e-490c-a2d1-2a4d52fcaaa4.JPG",
    alt: "Competition photo",
    category: "Competition",
    subcategory: "Competition",
  },
  {
    id: "international-extra-16",
    src: "/worlds/international/1add6673-bdaf-426e-a711-7dfa712d5f82.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-18",
    src: "/worlds/international/IMG_5220.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-19",
    src: "/worlds/international/IMG_5828.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-20",
    src: "/worlds/international/IMG_5831.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-21",
    src: "/worlds/international/IMG_5956.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-22",
    src: "/worlds/international/2026 asuncion.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  // Renamed by Emily from their original sequential/camera filenames to
  // descriptive ones (2026-08-12) -- captions below are pulled directly
  // from those filenames.
  {
    id: "beginnings-22-renamed",
    src: "/worlds/beginnings/beginnings-22 broke my arm lol.jpg",
    alt: "Beginnings photo",
    category: "Beginnings",
    subcategory: "Beginnings",
    caption: "Broke my arm lol",
  },
  {
    id: "behind-the-mat-extra-7",
    src: "/worlds/behind-the-mat/dinner in Asuncion.JPG",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
    caption: "Dinner in Asunción",
  },
  {
    id: "behind-the-mat-extra-8",
    src: "/worlds/behind-the-mat/escaped for lunch.jpg",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
    caption: "Escaped for lunch",
  },
  {
    id: "behind-the-mat-extra-9",
    src: "/worlds/behind-the-mat/favs.jpg",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
    caption: "Favs",
  },
  {
    id: "behind-the-mat-extra-10",
    src: "/worlds/behind-the-mat/gorjus.jpg",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
    caption: "Gorjus",
  },
  {
    id: "behind-the-mat-extra-11",
    src: "/worlds/behind-the-mat/most amazing mango mochi.jpg",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
    caption: "Most amazing mango mochi",
  },
  {
    id: "behind-the-mat-extra-12",
    src: "/worlds/behind-the-mat/scrumptious.jpg",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
    caption: "Scrumptious",
  },
  {
    id: "behind-the-mat-extra-13",
    src: "/worlds/behind-the-mat/with my girls.jpg",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
    caption: "With my girls",
  },
  {
    id: "competition-extra-8",
    src: "/worlds/competition/bc team 2022.jpg",
    alt: "Competition photo",
    category: "Competition",
    subcategory: "Competition",
    caption: "BC Team, 2022",
  },
  {
    id: "international-extra-23",
    src: "/worlds/international/2022.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
    caption: "2022",
  },
  {
    id: "international-extra-24",
    src: "/worlds/international/Mexico City 2022.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
    caption: "Mexico City, 2022",
  },
  {
    id: "international-extra-25",
    src: "/worlds/international/Pan Ams 2022 (Mexico City) .jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
    caption: "Pan Ams 2022 (Mexico City)",
  },
  // Newly uploaded — third batch, still under original camera filenames.
  {
    id: "international-extra-26",
    src: "/worlds/international/DSCN1148.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-27",
    src: "/worlds/international/DSCN1178.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-28",
    src: "/worlds/international/DSCN1205.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-29",
    src: "/worlds/international/DSCN1221.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-30",
    src: "/worlds/international/DSCN1235.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-31",
    src: "/worlds/international/DSCN1237.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-32",
    src: "/worlds/international/IMG_0062.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-33",
    src: "/worlds/international/IMG_0073.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-34",
    src: "/worlds/international/IMG_1602.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-35",
    src: "/worlds/international/IMG_1609.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-36",
    src: "/worlds/international/IMG_1610.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-37",
    src: "/worlds/international/IMG_1619.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-38",
    src: "/worlds/international/IMG_1642.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-39",
    src: "/worlds/international/IMG_1645.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-40",
    src: "/worlds/international/IMG_6120.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-41",
    src: "/worlds/international/IMG_8804.jpg",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "international-extra-42",
    src: "/worlds/international/IMG_8805.JPG",
    alt: "International photo",
    category: "International",
    subcategory: "International",
  },
  {
    id: "behind-the-mat-extra-14",
    src: "/worlds/behind-the-mat/IMG_6100.JPG",
    alt: "Behind the Mat photo",
    category: "Behind the Mat",
    subcategory: "Behind the Mat",
  },
];

// Full-width editorial photo breaks inside "What Karate Gave Me".
export const storyPhotos = ["/worlds/competition/IMG_5114.jpg", "/worlds/international/IMG_2900.jpg"];
