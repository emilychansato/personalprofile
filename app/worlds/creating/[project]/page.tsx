import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { HomeroomCase } from "@/components/worlds/creating/cases/HomeroomCase";
import { FirstDayCase } from "@/components/worlds/creating/cases/FirstDayCase";
import { MindOverMediaCase } from "@/components/worlds/creating/cases/MindOverMediaCase";
import { KarateLogCase } from "@/components/worlds/creating/cases/KarateLogCase";

const CASES = {
  homeroom: { title: "Homeroom", summary: "A personal planner web app that others can make their own." },
  firstday: { title: "FirstDay", summary: "A youth trial-day platform built at Western Ivey's Summer Business Program." },
  "mind-over-media": {
    title: "Mind Over Media",
    summary: "A deck of open-ended philosophy questions, built through Junior Achievement's Company Program.",
  },
  "karate-log": { title: "KarateOS", summary: "A training and mental-health log for competitive karate." },
} as const;

type ProjectSlug = keyof typeof CASES;

export function generateStaticParams() {
  return Object.keys(CASES).map((project) => ({ project }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ project: string }>;
}): Promise<Metadata> {
  const { project } = await params;
  const entry = CASES[project as ProjectSlug];
  if (!entry) return {};
  return { title: `${entry.title} — ${profile.name}`, description: entry.summary };
}

export default async function CreatingCasePage({ params }: { params: Promise<{ project: string }> }) {
  const { project } = await params;

  if (project === "homeroom") return <HomeroomCase />;
  if (project === "firstday") return <FirstDayCase />;
  if (project === "mind-over-media") return <MindOverMediaCase />;
  if (project === "karate-log") return <KarateLogCase />;
  notFound();
}
