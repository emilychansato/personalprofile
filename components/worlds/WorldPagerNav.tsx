import { ArrowLeft, ArrowRight } from "lucide-react";
import { worlds } from "@/data/worlds";
import { MagneticLink } from "@/components/ui/MagneticLink";

// Bottom-of-page prev/next between worlds, cycling through data/worlds.ts's
// own order (Moments isn't part of that array — it's a separate archive,
// not one of the six life "worlds" — so it's never a pager target).
export function WorldPagerNav({ currentSlug }: { currentSlug: string }) {
  const index = worlds.findIndex((world) => world.slug === currentSlug);
  if (index === -1) return null;

  const previous = worlds[(index - 1 + worlds.length) % worlds.length];
  const next = worlds[(index + 1) % worlds.length];

  return (
    <div className="border-t border-border-subtle py-10 sm:py-12">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-6 px-6 sm:px-8">
        <MagneticLink
          href={`/worlds/${previous.slug}`}
          pull={0.2}
          className="link-underline group flex min-w-0 items-center gap-2 text-foreground-subtle transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4 flex-shrink-0 transition-transform group-hover:-translate-x-0.5" />
          <span className="min-w-0">
            <span className="font-caption block text-[9px] text-foreground-subtle">Previous world</span>
            <span className="font-serif block truncate text-base italic">{previous.label}</span>
          </span>
        </MagneticLink>

        <MagneticLink
          href={`/worlds/${next.slug}`}
          pull={0.2}
          className="link-underline group flex min-w-0 items-center justify-end gap-2 text-right text-foreground-subtle transition-colors hover:text-primary"
        >
          <span className="min-w-0">
            <span className="font-caption block text-[9px] text-foreground-subtle">Next world</span>
            <span className="font-serif block truncate text-base italic">{next.label}</span>
          </span>
          <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
        </MagneticLink>
      </div>
    </div>
  );
}
