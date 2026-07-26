export interface Profile {
  name: string;
  firstName: string;
  location: string;
  email: string;
  phone: string;
  taglines: string[];
  summary: string;
  longBio: string[];
  currentFocus: string;
  resumeUrl: string;
  avatarInitials: string;
}

export interface JourneyPoint {
  year: string;
  title: string;
  description: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

export interface InfoCard {
  icon: string;
  label: string;
  value: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string[];
  tags: string[];
}

export type HighlightCategory = "Karate" | "School" | "Leadership" | "Service" | "Recognition";

export interface HighlightEntry {
  id: string;
  title: string;
  category: HighlightCategory;
  year: string;
  summary: string;
  description: string;
  details: string[];
  stats?: { label: string; value: string }[];
  status: "Active" | "Completed" | "Ongoing";
  tags: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  years: number;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: SkillItem[];
}

export interface EducationEntry {
  id: string;
  school: string;
  credential: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  provider: string;
  date: string;
  description: string;
}

export interface AwardEntry {
  id: string;
  title: string;
  event: string;
  year: string;
  description: string;
  tier: "gold" | "silver" | "bronze" | "honor";
}

export interface TestimonialEntry {
  id: string;
  name: string;
  role: string;
  quote: string;
  initials: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface WorldRecord {
  heading: string;
  intro: string;
  stats: { label: string; value: string }[];
  /** Reuses AwardEntry as-is — the record table is literally the awards data, filtered per world. */
  rows: AwardEntry[];
}

export interface WorldStory {
  heading: string;
  /** First-draft reflective copy, grounded only in confirmed facts — for Emily to edit, not asserted memoir. */
  paragraphs: string[];
  pullQuote?: string;
}

export interface WorldDeeper {
  heading: string;
  intro?: string;
  /** Reuses HighlightEntry as-is — the narrative timeline is the highlights data, filtered per world. */
  timeline: HighlightEntry[];
}

export interface WorldVideo {
  heading: string;
  youtubeId: string;
  title: string;
  caption?: string;
}

export interface WorldTakeaways {
  heading: string;
  /** Short, discrete bullet points — one lesson per line, not flowing prose. */
  points: string[];
  /** Optional short personal mantra/line, shown as a floating handwritten-style
   * note next to the list (only SpeakingTakeaways renders this so far). */
  mantra?: string;
}

export interface World {
  slug: string;
  number: string;
  label: string;
  kicker: string;
  title: string;
  subtitle?: string;
  status: "published" | "draft";
  summary: string;
  record?: WorldRecord;
  story?: WorldStory;
  deeper?: WorldDeeper;
  video?: WorldVideo;
  takeaways?: WorldTakeaways;
}

export interface WorldsPreviewTile {
  slug: string;
  number: string;
  label: string;
  kicker: string;
  summary: string;
  status: "published" | "draft";
}
