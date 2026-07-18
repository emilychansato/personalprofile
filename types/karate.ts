export interface StatBreakdownEntry {
  year: number;
  competition: string;
  location: string;
  result: string;
  photo?: string;
  reflection?: string;
}

export interface KarateStat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  /** Archival photo fluttering behind the count-up number in THE RECORD. */
  photo: string;
  breakdown: StatBreakdownEntry[];
}

export type KarateEra = "beginnings" | "national-team" | "international";

export interface JourneyEntry {
  year: number;
  title: string;
  location?: string;
  era: KarateEra;
  photo: string;
  /** Short label handed to CircularGallery's canvas-drawn text — keep it brief, it doesn't wrap. */
  galleryText: string;
}

export type ArchiveCategoryName = "Competition" | "International" | "Behind the Mat" | "Beginnings";

export interface ArchivePhoto {
  id: string;
  src: string;
  alt: string;
  category: ArchiveCategoryName;
  subcategory: string;
  caption?: string;
}
