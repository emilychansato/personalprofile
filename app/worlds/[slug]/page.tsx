import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { worlds, getWorld } from "@/data/worlds";
import { profile } from "@/data/profile";
import { WorldTemplate } from "@/components/worlds/WorldTemplate";
import { KarateWorld } from "@/components/worlds/karate/KarateWorld";
import { SpeakingWorld } from "@/components/worlds/speaking/SpeakingWorld";
import { CreatingWorld } from "@/components/worlds/creating/CreatingWorld";
import { WorkWorld } from "@/components/worlds/work/WorkWorld";
import { DossierUnfold } from "@/components/worlds/DossierUnfold";

const siteUrl = "https://emilychansato.com";

export function generateStaticParams() {
  return worlds.map((world) => ({ slug: world.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const world = getWorld(slug);
  if (!world) return {};

  const title = `${world.label} — ${profile.name}`;
  return {
    title,
    description: world.summary,
    openGraph: {
      title,
      description: world.summary,
      url: `${siteUrl}/worlds/${world.slug}`,
    },
  };
}

export default async function WorldPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const world = getWorld(slug);
  if (!world) notFound();

  // Ref.23 — dossier-unfold transition, once, at the top of every World
  // page, regardless of which component below renders its actual content.
  if (world.slug === "karate")
    return (
      <DossierUnfold>
        <KarateWorld world={world} />
      </DossierUnfold>
    );
  if (world.slug === "speaking")
    return (
      <DossierUnfold>
        <SpeakingWorld world={world} />
      </DossierUnfold>
    );
  if (world.slug === "creating")
    return (
      <DossierUnfold>
        <CreatingWorld world={world} />
      </DossierUnfold>
    );
  if (world.slug === "work")
    return (
      <DossierUnfold>
        <WorkWorld world={world} />
      </DossierUnfold>
    );
  return (
    <DossierUnfold>
      <WorldTemplate world={world} />
    </DossierUnfold>
  );
}
