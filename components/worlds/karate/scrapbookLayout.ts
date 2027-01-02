import type { ArchivePhoto } from "@/types/karate";
import { photoSizes } from "@/data/karate-photo-sizes";

// Page area in layout units (width 100).
export const PAGE_W = 100;
export const PAGE_H = 130;
const GAP = 4;

// When and where, worked out from camera dates, banners and file names.
// Photos that can't be placed keep no label.
const TRIPS: { label: string; year: number; match: RegExp }[] = [
  { label: "Costa Rica 2026", year: 2026, match: /international\/(DSCN|IMG_00|IMG_16|IMG_880)/ },
  { label: "Nationals 2026", year: 2026, match: /behind-the-mat-25\./ },
  {
    label: "Asunción 2025",
    year: 2025,
    match: /international-(1|3|4|5|8)\.|a7b984fd|1add6673|IMG_5220|IMG_5956|asuncion|IMG_5074|451458dd|02384423|ae5ec0b9/i,
  },
  {
    label: "Mexico City 2022",
    year: 2022,
    match: /international-7\.|IMG_2576|IMG_5205|IMG_5219|12458a96|2bb3b6c8|3ce968ab|41d93304|9d64dcf5|cbd2853e|cea9c019|international\/2022|Mexico City|Pan Ams 2022/,
  },
  { label: "BC Team 2022", year: 2022, match: /bc team 2022/ },
];

const trip = (p: ArchivePhoto) => TRIPS.find((t) => t.match.test(p.src));
export const labelFor = (p: ArchivePhoto) => p.caption ?? trip(p)?.label;

/** Newest first. Unplaced photos sit between 2025 and 2022. */
export const newestFirst = (photos: ArchivePhoto[]) =>
  [...photos].sort((a, b) => (trip(b)?.year ?? 2023) - (trip(a)?.year ?? 2023));

export type Placed = { index: number; left: number; top: number; width: number; height: number; tilt: number };

const ratio = (p: ArchivePhoto) => {
  const size = photoSizes[p.src];
  return size ? size[0] / size[1] : 1;
};

// Every way to stack the photos, in order, as rows of one or two.
const rowings = (n: number): number[][] =>
  n === 0 ? [[]] : [1, 2].filter((k) => k <= n).flatMap((k) => rowings(n - k).map((rest) => [k, ...rest]));

const TILTS = [-3, 2.2, 1.4, -2];

function arrange(photos: ArchivePhoto[], start: number) {
  let best: { fill: number; placed: Placed[] } = { fill: -1, placed: [] };
  for (const rows of rowings(photos.length)) {
    let i = 0;
    const shaped = rows.map((k) => {
      const group = photos.slice(i, i + k).map((p, j) => ({ index: start + i + j, r: ratio(p) }));
      i += k;
      const sum = group.reduce((t, g) => t + g.r, 0);
      return { group, h: Math.min((PAGE_W - GAP * (k + 1)) / sum, PAGE_H * 0.6) };
    });
    const room = PAGE_H - GAP * (rows.length + 1);
    const scale = Math.min(1, room / shaped.reduce((t, s) => t + s.h, 0));
    const spare = (room - shaped.reduce((t, s) => t + s.h * scale, 0)) / (rows.length + 1);
    let top = GAP + spare;
    let area = 0;
    const placed: Placed[] = [];
    shaped.forEach((row, r) => {
      const h = row.h * scale;
      const used = row.group.reduce((t, g) => t + g.r * h, 0) + GAP * (row.group.length - 1);
      // Nudge rows off centre so the page looks pasted by hand.
      let left = (PAGE_W - used) * (row.group.length === 1 ? (r % 2 ? 0.7 : 0.3) : 0.5);
      for (const g of row.group) {
        const width = g.r * h;
        area += width * h;
        placed.push({ index: g.index, left, top, width, height: h, tilt: TILTS[g.index % TILTS.length] });
        left += width + GAP;
      }
      top += h + GAP + spare;
    });
    const fill = area / (PAGE_W * PAGE_H);
    if (fill > best.fill) best = { fill, placed };
  }
  return best;
}

/** Three or four photos to a page, whichever fills it better. */
export function layoutPages(photos: ArchivePhoto[]) {
  const pages: Placed[][] = [];
  for (let at = 0; at < photos.length; ) {
    const left = photos.length - at;
    const options = (left <= 4 ? [left] : left === 5 ? [3] : left === 6 ? [3] : [3, 4]).map((n) => ({
      n,
      ...arrange(photos.slice(at, at + n), at),
    }));
    const pick = options.reduce((a, b) => (b.fill > a.fill ? b : a));
    pages.push(pick.placed);
    at += pick.n;
  }
  return pages;
}
